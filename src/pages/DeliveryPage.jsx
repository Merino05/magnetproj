import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Truck } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { useCart } from '../context/CartContext';
import { deliveryTimeSlots } from '../data/sizeGuideData';
import { useAuth } from '../hooks/useAuth';
import { useFetchWithFallback } from '../hooks/useFetchWithFallback';
import { orderService } from '../services/orderService';
import { parseDrfError } from '../utils/drfErrorParser';
import { formatPrice, toPersianDigits } from '../utils/formatters';
import { normalizeIranMobile, validateDeliveryForm } from '../utils/validators';

export default function DeliveryPage() {
  const { items, netSubtotal, qualifiesForFreeShipping, clearCart } = useCart();
  const { user } = useAuth();

  const { data: methods } = useFetchWithFallback(
    () => orderService.getDeliveryMethods(),
    [],
    { initialData: [] }
  );

  const [selectedMethodId, setSelectedMethodId] = useState('tehran-express');
  const [selectedSlot, setSelectedSlot] = useState('afternoon');
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [form, setForm] = useState({
    fullName: user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : '',
    phone: user?.phone || '',
    province: 'تهران',
    city: 'تهران',
    address: '',
    postalCode: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const activeMethod =
    (methods || []).find((m) => m.id === selectedMethodId) || (methods || [])[0];

  const deliveryCost =
    !activeMethod || (qualifiesForFreeShipping && activeMethod.freeEligible)
      ? 0
      : activeMethod.cost;

  const finalTotal = netSubtotal + deliveryCost;

  const handleSubmitOrder = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const validation = validateDeliveryForm(form);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const { data: order } = await orderService.createOrder({
        fullName: form.fullName.trim(),
        phone: normalizeIranMobile(form.phone),
        province: form.province.trim(),
        city: form.city.trim(),
        address: form.address.trim(),
        postalCode: form.postalCode.trim(),
        deliveryMethodId: activeMethod?.id || selectedMethodId,
        deliveryMethodTitle: activeMethod?.title || 'ارسال استاندارد',
        deliveryTimeSlot: selectedSlot,
        paymentMethod,
        totalAmount: finalTotal,
        items: items.map((item) => ({
          productId: item.id,
          title: item.title,
          size: item.selectedSize,
          quantity: item.quantity,
          price: item.price,
        })),
      });

      setConfirmedOrder(order);
      clearCart();
    } catch (error) {
      const parsed = parseDrfError(error);
      setFieldErrors(parsed.fieldErrors);
      setSubmitError(parsed.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="border border-line bg-surface p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-bold text-ink">
            سفارش شما با موفقیت ثبت شد
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            کد سفارش <span className="font-mono font-bold text-ink" dir="ltr">{confirmedOrder.id}</span> — {confirmedOrder.statusLabel}
          </p>

          <dl className="mt-8 space-y-3 border-y border-line py-5 text-right text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-muted">روش ارسال</dt>
              <dd className="font-medium text-ink">{confirmedOrder.deliveryMethodTitle}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">کد پیگیری مرسوله</dt>
              <dd className="font-mono font-medium text-ink" dir="ltr">
                {confirmedOrder.trackingCode}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">مبلغ کل سفارش</dt>
              <dd className="font-bold tabular-nums text-ink">
                {formatPrice(confirmedOrder.totalAmount)}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/account"
              className="inline-flex min-h-[44px] items-center bg-btn px-6 py-2.5 text-sm font-medium text-btn-fg"
            >
              پیگیری در حساب کاربری
            </Link>
            <Link
              to="/products"
              className="inline-flex min-h-[44px] items-center border border-line-strong px-6 py-2.5 text-sm font-medium text-ink"
            >
              بازگشت به فروشگاه
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="شیوه ارسال و اطلاعات تحویل"
        subtitle="جزئیات نشانی، انتخاب زمان ارسال و تایید نهایی سفارش کفش"
        breadcrumbs={[{ label: 'سبد خرید', to: '/cart' }, { label: 'ارسال و تحویل' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {(methods || []).map((method) => (
                <div key={method.id} className="border border-line bg-surface p-6">
                  <Truck className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h2 className="mt-3 text-base font-bold text-ink">{method.title}</h2>
                  <p className="mt-1 text-xs font-medium text-accent">{method.eta}</p>
                  <p className="mt-2 text-xs leading-6 text-ink-muted">{method.description}</p>
                  <p className="mt-4 text-sm font-bold tabular-nums text-ink">
                    {method.cost === 0 ? 'رایگان' : formatPrice(method.cost)}
                  </p>
                </div>
              ))}
            </div>
            <div className="border border-line bg-surface p-6 text-center text-sm text-ink-muted">
              برای ثبت نهایی ارسال، ابتدا کفش مورد نظر خود را به سبد خرید اضافه کنید.
              <div className="mt-4">
                <Link
                  to="/products"
                  className="inline-flex min-h-[44px] items-center bg-btn px-6 py-2.5 text-xs font-medium text-btn-fg"
                >
                  مشاهده کفش‌ها
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} noValidate className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <section className="border border-line bg-surface p-6 sm:p-8">
                <h2 className="text-lg font-bold text-ink">۱. نشانی تحویل‌گیرنده</h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="del-name" className="block text-xs font-semibold text-ink-secondary">
                      نام و نام خانوادگی
                    </label>
                    <input
                      id="del-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="del-phone" className="block text-xs font-semibold text-ink-secondary">
                      شماره موبایل
                    </label>
                    <input
                      id="del-phone"
                      type="tel"
                      dir="ltr"
                      placeholder="09123456789"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3 text-right text-sm text-ink focus:border-ink focus:outline-none"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="del-province" className="block text-xs font-semibold text-ink-secondary">
                      استان
                    </label>
                    <input
                      id="del-province"
                      type="text"
                      value={form.province}
                      onChange={(e) => setForm({ ...form, province: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                    {fieldErrors.province && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.province}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="del-city" className="block text-xs font-semibold text-ink-secondary">
                      شهر
                    </label>
                    <input
                      id="del-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                    {fieldErrors.city && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.city}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="del-address" className="block text-xs font-semibold text-ink-secondary">
                      نشانی کامل پستی (خیابان، پلاک، واحد)
                    </label>
                    <textarea
                      id="del-address"
                      rows={2}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="mt-1.5 w-full border border-line-strong bg-input p-3 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                    {fieldErrors.address && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.address}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="del-postal" className="block text-xs font-semibold text-ink-secondary">
                      کد پستی ۱۰ رقمی
                    </label>
                    <input
                      id="del-postal"
                      type="text"
                      dir="ltr"
                      maxLength={10}
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3 text-right font-mono text-sm text-ink focus:border-ink focus:outline-none"
                    />
                    {fieldErrors.postalCode && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.postalCode}</p>
                    )}
                  </div>
                </div>
              </section>

              <section className="border border-line bg-surface p-6 sm:p-8">
                <h2 className="text-lg font-bold text-ink">۲. روش و زمان تحویل</h2>
                <div className="mt-4 space-y-3">
                  {(methods || []).map((method) => {
                    const effectiveCost =
                      qualifiesForFreeShipping && method.freeEligible ? 0 : method.cost;
                    return (
                      <label
                        key={method.id}
                        className={`flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors ${
                          selectedMethodId === method.id
                            ? 'border-ink bg-surface-muted'
                            : 'border-line hover:border-line-strong'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="deliveryMethod"
                            checked={selectedMethodId === method.id}
                            onChange={() => setSelectedMethodId(method.id)}
                            className="mt-1"
                          />
                          <div>
                            <p className="text-sm font-bold text-ink">{method.title}</p>
                            <p className="mt-0.5 text-xs text-accent">{method.eta}</p>
                            <p className="mt-1 text-xs text-ink-muted">{method.description}</p>
                          </div>
                        </div>
                        <span className="shrink-0 text-sm font-bold tabular-nums text-ink">
                          {effectiveCost === 0 ? 'رایگان' : formatPrice(effectiveCost)}
                        </span>
                      </label>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold text-ink-secondary">بازه زمانی پیشنهادی</p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {deliveryTimeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlot(slot.id)}
                        className={`min-h-[42px] border px-3 text-xs font-medium transition-colors ${
                          selectedSlot === slot.id
                            ? 'border-btn bg-btn text-btn-fg'
                            : 'border-line-strong bg-surface text-ink-secondary hover:border-ink'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              <section className="border border-line bg-surface p-6 sm:p-8">
                <h2 className="text-lg font-bold text-ink">۳. شیوه پرداخت</h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-center gap-3 border p-4 ${
                      paymentMethod === 'online'
                        ? 'border-ink bg-surface-muted'
                        : 'border-line'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'online'}
                      onChange={() => setPaymentMethod('online')}
                    />
                    <div>
                      <p className="text-sm font-bold text-ink">پرداخت اینترنتی شتاب</p>
                      <p className="text-xs text-ink-muted">درگاه امن بانکی</p>
                    </div>
                  </label>
                  <label
                    className={`flex cursor-pointer items-center gap-3 border p-4 ${
                      paymentMethod === 'cod'
                        ? 'border-ink bg-surface-muted'
                        : 'border-line'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <div>
                      <p className="text-sm font-bold text-ink">پرداخت در محل (تهران)</p>
                      <p className="text-xs text-ink-muted">تسویه با کارت‌خوان هنگام تحویل</p>
                    </div>
                  </label>
                </div>
              </section>
            </div>

            <aside className="border border-line bg-surface p-6 lg:col-span-4 lg:self-start">
              <h2 className="text-base font-bold text-ink">خلاصه فاکتور سفارش</h2>

              <ul className="mt-4 divide-y divide-line text-xs">
                {items.map((item) => (
                  <li key={item.cartKey || item.id} className="flex justify-between gap-2 py-2.5">
                    <span className="text-ink-secondary">
                      {item.title} (سایز {item.selectedSize} × {toPersianDigits(item.quantity)})
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-ink">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-sm">
                <div className="flex justify-between text-ink-muted">
                  <dt>جمع کالاها</dt>
                  <dd className="tabular-nums">{formatPrice(netSubtotal)}</dd>
                </div>
                <div className="flex justify-between text-ink-muted">
                  <dt>هزینه ارسال</dt>
                  <dd className="tabular-nums">
                    {deliveryCost === 0 ? 'رایگان' : formatPrice(deliveryCost)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-base font-bold text-ink">
                  <dt>قابل پرداخت</dt>
                  <dd className="tabular-nums">{formatPrice(finalTotal)}</dd>
                </div>
              </dl>

              {submitError && (
                <div role="alert" className="mt-4 bg-red-50 p-3 text-xs text-red-800 dark:bg-red-950/60 dark:text-red-200">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 min-h-[48px] w-full bg-btn px-6 py-3 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover disabled:opacity-60"
              >
                {submitting ? 'در حال ثبت سفارش...' : 'ثبت نهایی سفارش'}
              </button>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
