"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { User, Mail, Phone, Globe, Building, KeyRound, Ticket, CreditCard, ShieldCheck, Check } from "lucide-react";

import { useRouter } from "@/src/i18n/navigation";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { useApplyPromoMutation } from "../api/apply-promo";
import { useCreateBookingMutation, type TripBookingInput } from "../api/create-booking";
import { useCartStore } from "@/src/store/use-cart-store";

interface CheckoutFormProps {
  onDiscountChange: (amount: number) => void;
}

export function CheckoutForm({
  onDiscountChange,
}: CheckoutFormProps) {
  const router = useRouter();
  const { items, clearCart, setLastBooking } = useCartStore();
  const t = useTranslations("CheckoutPage.form");
  
  // Billing Details State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nationality, setNationality] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [roomNo, setRoomNo] = useState("");

  // Coupon State
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [bookingError, setBookingError] = useState("");

  const applyPromoMutation = useApplyPromoMutation();
  const createBookingMutation = useCreateBookingMutation();
  const currencyName = items[0]?.trip.currencyName || "EUR";

  const handleApplyCoupon = (e: React.MouseEvent) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");
    if (!coupon.trim()) return;

    applyPromoMutation.mutate(coupon.trim(), {
      onSuccess: (data) => {
        setAppliedCoupon(coupon.trim());
        setCouponSuccess(
          t("coupon.success", {
            amount: formatPrice(data.discountEuro, currencyName),
          }),
        );
        onDiscountChange(data.discountEuro);
      },
      onError: () => {
        setCouponError(t("coupon.invalid"));
        setAppliedCoupon(null);
        onDiscountChange(0);
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError("");

    const cartItems = useCartStore.getState().items;
    if (cartItems.length === 0) return;

    const tripsBookings: TripBookingInput[] = cartItems.map((item) => ({
      tripId: item.trip.id,
      tripTimeId: item.tripTime.id,
      noPerson: item.noPerson,
      leaveDate: item.date,
    }));

    const parsedCode =
      appliedCoupon && Number.isFinite(Number(appliedCoupon))
        ? Number(appliedCoupon)
        : null;

    createBookingMutation.mutate(
      {
        firstName,
        lastName,
        email,
        phone,
        nationality: nationality || t("nationalityFallback"),
        code: parsedCode,
        hotelName,
        roomNo,
        tripsBookings,
      },
      {
        onSuccess: (data) => {
          setLastBooking(data);
          clearCart();
          router.push("/checkout/success");
        },
        onError: (error) => {
          const message =
            error instanceof Error ? error.message : t("submit.error");
          setBookingError(message);
          toast.error(message);
        },
      },
    );
  };

  return (
    <div className="flex-1">
      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        
        {/* Section 1: Contact & Personal Details */}
        <div className="rounded-3xl border border-[#e3e6e8] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
          <div className="mb-6 flex items-center gap-3 border-b border-[#e3e6e8] pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef8fc] text-[var(--color-ocean)]">
              <User size={18} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[var(--color-deep-ocean)] sm:text-xl">
                {t("billing.title")}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--color-muted)]">Please enter the lead rider details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* First Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[var(--color-deep-ocean)]">
                {t("billing.fields.firstName.label")} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder={t("billing.fields.firstName.placeholder")}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
              />
            </div>

            {/* Last Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[var(--color-deep-ocean)]">
                {t("billing.fields.lastName.label")} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder={t("billing.fields.lastName.placeholder")}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
              />
            </div>
            
            {/* Nationality */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-[var(--color-deep-ocean)]">
                {t("billing.fields.nationality.label")} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder={t("billing.fields.nationality.placeholder")}
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="w-full rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
                />
                <Globe size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8c979f]" />
              </div>
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-[var(--color-deep-ocean)]">
                {t("billing.fields.email.label")} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder={t("billing.fields.email.placeholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
                />
                <Mail size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8c979f]" />
              </div>
              <p className="text-[11px] text-[var(--color-muted)]">Your ride enquiry details will be sent to this email.</p>
            </div>

            {/* Phone / WhatsApp */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-[var(--color-deep-ocean)]">
                {t("billing.fields.phone.label")} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  placeholder={t("billing.fields.phone.placeholder")}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
                />
                <Phone size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8c979f]" />
              </div>
              <p className="text-[11px] text-[var(--color-muted)]">Used for pickup updates and ride coordination.</p>
            </div>

            {/* Hotel Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[var(--color-deep-ocean)]">
                {t("billing.fields.hotelName.label")} <span className="font-normal text-[var(--color-muted)]">(Optional)</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t("billing.fields.hotelName.placeholder")}
                  value={hotelName}
                  onChange={(e) => setHotelName(e.target.value)}
                  className="w-full rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
                />
                <Building size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8c979f]" />
              </div>
            </div>

            {/* Room Number */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[var(--color-deep-ocean)]">
                {t("billing.fields.roomNo.label")} <span className="font-normal text-[var(--color-muted)]">(Optional)</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t("billing.fields.roomNo.placeholder")}
                  value={roomNo}
                  onChange={(e) => setRoomNo(e.target.value)}
                  className="w-full rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
                />
                <KeyRound size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8c979f]" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Promo Code / Coupon */}
        <div className="rounded-3xl border border-[#e3e6e8] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef8fc] text-[var(--color-ocean)]">
              <Ticket size={18} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--color-deep-ocean)]">
                {t("coupon.title")}
              </h2>
              <p className="text-xs text-[var(--color-muted)]">Have a ride enquiry discount voucher?</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              placeholder={t("coupon.placeholder")}
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="w-full flex-1 rounded-xl border border-[#e3e6e8] bg-white px-4 py-3 text-sm uppercase tracking-wider text-[var(--color-deep-ocean)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[var(--color-ocean)] focus:ring-2 focus:ring-[#3898b8]/20"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={applyPromoMutation.isPending || !coupon.trim()}
              style={{ color: "#ffffff" }}
              className="w-full shrink-0 cursor-pointer rounded-xl bg-[var(--color-deep-ocean)] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[var(--color-ocean)] active:scale-98 disabled:opacity-40 sm:w-auto"
            >
              {applyPromoMutation.isPending ? t("coupon.applying") : t("coupon.apply")}
            </button>
          </div>

          {couponError && (
            <p className="mt-2 text-xs font-semibold text-rose-500">{couponError}</p>
          )}
          {couponSuccess && (
            <div className="mt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <Check size={14} />
              <span>{couponSuccess}</span>
            </div>
          )}
        </div>

        {/* Section 3: Payment Method */}
        <div className="rounded-3xl border border-[#e3e6e8] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
          <div className="mb-6 flex items-center gap-3 border-b border-[#e3e6e8] pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff4e4] text-[#a86300]">
              <CreditCard size={18} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--color-deep-ocean)]">
                {t("payment.title")}
              </h2>
              <p className="text-xs text-[var(--color-muted)]">Payment is arranged with the riding team</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {/* Pay on arrival / Book now pay later */}
            <label className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-[var(--color-ocean)] bg-[#eef8fc] p-4 transition-all">
              <div className="flex items-center gap-3.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--color-ocean)]">
                  <div className="h-2.5 w-2.5 rounded-full bg-[var(--color-ocean)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-[var(--color-deep-ocean)]">
                    {t("payment.bookNowPayLater")}
                  </span>
                  <span className="text-xs text-[var(--color-muted)]">
                    Confirm payment details with the riding team before your ride
                  </span>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-100">
                Recommended
              </span>
            </label>
          </div>
        </div>

        {/* Submit Booking Button */}
        <div>
          {bookingError && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-600">
              {bookingError}
            </div>
          )}

          <button
            type="submit"
            disabled={createBookingMutation.isPending}
            style={{ color: "#ffffff" }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#3898b8] py-4 text-center text-base font-bold text-white shadow-lg shadow-[#3898b8]/20 transition-all hover:bg-[#247a9a] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShieldCheck size={20} />
            <span>
              {createBookingMutation.isPending
                ? t("submit.confirming")
                : t("submit.confirm")}
            </span>
          </button>
          <p className="mt-2 text-center text-xs text-[var(--color-muted)]">
            Preparing this enquiry does not create a reservation or payment.
          </p>
        </div>

      </form>
    </div>
  );
}
