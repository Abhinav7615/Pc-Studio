import mongoose from 'mongoose';
import { LOADING_GADGETS } from '@/lib/animationSettings';
import { AUTH_SHOWCASE_DEFAULTS } from '@/lib/authShowcaseSettings';

const BusinessSettingsSchema = new mongoose.Schema({
  websiteName: { type: String, default: 'Refurbished PC Studio' },
  websiteSubtitle: { type: String, default: 'Shop premium refurbished computers' },
  whatsapp: { type: String },
  contactEmail: { type: String },
  businessEmail: { type: String },
  businessPhone: { type: String },
  businessAddress: { type: String },
  bankAccountNumber: { type: String },
  bankName: { type: String },
  ifscCode: { type: String },
  upiId: { type: String },
  gstin: { type: String },
  adminWhatsapp: { type: String },
  staffWhatsapp: { type: String },
  contactWhatsapp: { type: String },
  offlineShopAddress: { type: String },
  offlineShopCity: { type: String },
  offlineShopState: { type: String },
  offlineShopPincode: { type: String },
  offlineShopGoogleMapsLink: { type: String },
  offlineShopEnabled: { type: Boolean, default: false },
  siteOpen: { type: Boolean, default: true },
  scheduleEnabled: { type: Boolean, default: false },
  alwaysOpen247: { type: Boolean, default: true },
  globalOpenTime: { type: String, default: '00:00' },
  globalCloseTime: { type: String, default: '23:59' },
  closedPageTitle: { type: String, default: 'Website Temporarily Closed' },
  closedPageMessage: { type: String, default: 'We are currently closed. Please visit again during working hours.' },
  
  // Brand & Logo
  brandLogo: { type: String, default: '' },
  darkLogo: { type: String, default: '' },
  favicon: { type: String, default: '' },
  invoiceLogo: { type: String, default: '' },
  categoryFilterEnabled: { type: Boolean, default: true },
  
  // Font & Typography
  fontFamily: { type: String, default: 'system-ui, -apple-system, sans-serif' },
  headingFontFamily: { type: String, default: 'system-ui, -apple-system, sans-serif' },
  
  // Layout
  buttonRadius: { type: String, default: '0.75rem' },
  cardRadius: { type: String, default: '1rem' },
  cardPadding: { type: String, default: '1.5rem' },
  headerHeight: { type: String, default: '72px' },
  containerMaxWidth: { type: String, default: '1280px' },
  
  // Main Theme Colors
  themePreset: {
    type: String,
    enum: ['custom', 'aurora', 'midnight', 'forest', 'terracotta', 'graphite'],
    default: 'aurora',
  },
  siteAnimationsEnabled: { type: Boolean, default: true },
  authAnimationsEnabled: { type: Boolean, default: true },
  loadingAnimationsEnabled: { type: Boolean, default: true },
  loadingGadgetMode: { type: String, enum: ['all', 'single'], default: 'all' },
  loadingGadget: {
    type: String,
    enum: LOADING_GADGETS.map(({ id }) => id),
    default: 'laptop',
  },
  authShowcaseAnimationsEnabled: {
    type: Boolean,
    default: AUTH_SHOWCASE_DEFAULTS.authShowcaseAnimationsEnabled,
  },
  authShowcaseBrandTitle: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseBrandTitle },
  authShowcaseBrandSubtitle: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseBrandSubtitle },
  authShowcaseLoginEyebrow: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseLoginEyebrow },
  authShowcaseLoginTitle: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseLoginTitle },
  authShowcaseLoginDescription: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseLoginDescription },
  authShowcaseRegisterEyebrow: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseRegisterEyebrow },
  authShowcaseRegisterTitle: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseRegisterTitle },
  authShowcaseRegisterDescription: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseRegisterDescription },
  authShowcaseFeatureOne: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseFeatureOne },
  authShowcaseFeatureTwo: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseFeatureTwo },
  authShowcaseFeatureThree: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseFeatureThree },
  authShowcaseFooter: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseFooter },
  authShowcaseDeviceOne: {
    type: String,
    enum: ['custom', ...LOADING_GADGETS.map(({ id }) => id)],
    default: AUTH_SHOWCASE_DEFAULTS.authShowcaseDeviceOne,
  },
  authShowcaseDeviceTwo: {
    type: String,
    enum: ['custom', ...LOADING_GADGETS.map(({ id }) => id)],
    default: AUTH_SHOWCASE_DEFAULTS.authShowcaseDeviceTwo,
  },
  authShowcaseDeviceOneImage: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseDeviceOneImage },
  authShowcaseDeviceTwoImage: { type: String, default: AUTH_SHOWCASE_DEFAULTS.authShowcaseDeviceTwoImage },
  primaryColor: { type: String, default: '#3b82f6' },
  secondaryColor: { type: String, default: '#8b5cf6' },
  accentColor: { type: String, default: '#10b981' },
  
  // Background Colors
  backgroundColor: { type: String, default: '#f8fafc' },
  headerBgColor: { type: String, default: '#ffffff' },
  // footerBgColor already defined above, remove duplicate
  
  // Text Colors
  textColor: { type: String, default: '#1e293b' },
  headingColor: { type: String, default: '#0f172a' },
  websiteNameColor: { type: String, default: '#3b82f6' },
  
  // Card & Surface Colors
  cardColor: { type: String, default: '#ffffff' },
  cardBorderColor: { type: String, default: '#e2e8f0' },
  
  // Button Colors
  buttonPrimaryBg: { type: String, default: '#3b82f6' },
  buttonPrimaryText: { type: String, default: '#ffffff' },
  buttonSecondaryBg: { type: String, default: '#8b5cf6' },
  buttonSecondaryText: { type: String, default: '#ffffff' },
  
  // Contact Colors
  contactWhatsappColor: { type: String, default: '#22c55e' },
  contactEmailColor: { type: String, default: '#3b82f6' },
  contactInfoEnabled: { type: Boolean, default: true },
  contactSectionEnabled: { type: Boolean, default: true },
  quickLinksEnabled: { type: Boolean, default: true },
  quickLink1Text: { type: String, default: 'Browse Stock' },
  quickLink1Href: { type: String, default: '/' },
  quickLink2Text: { type: String, default: 'Offers' },
  quickLink2Href: { type: String, default: '/offers' },
  quickLink3Text: { type: String, default: 'Orders' },
  quickLink3Href: { type: String, default: '/orders' },
  quickLink4Text: { type: String, default: 'Contact' },
  quickLink4Href: { type: String, default: '/contact' },
  ownerAddress: { type: String, default: '' },
  ownerPhone1: { type: String, default: '' },
  ownerMapLink: { type: String, default: '' },
  storeTiming: { type: String, default: 'Mon-Sat 10am-7pm' },

  // Footer Customization
  footerBgColor: { type: String, default: '#1e293b' },
  footerTextColor: { type: String, default: '#f1f5f9' },
  footerText: { type: String, default: 'Shop premium refurbished laptops & computers. Quality assured, best prices, trusted by professionals.' },
  footerBadgeText: { type: String, default: 'Trusted Refurbished Marketplace' },
  footerCopyright: { type: String, default: '' },
  footerMadeWith: { type: String, default: '' },
  footerFacebook: { type: String, default: '' },
  footerTwitter: { type: String, default: '' },
  footerInstagram: { type: String, default: '' },
  footerLinkedin: { type: String, default: '' },
  footerBorderColor: { type: String, default: '#334155' },
  footerBadgeBg: { type: String, default: 'rgba(30,64,175,0.2)' },
  footerBadgeColor: { type: String, default: '#38bdf8' },
  footerDescColor: { type: String, default: '#f1f5f9' },
  footerBottomTextColor: { type: String, default: '#94a3b8' },
  privacyPolicy: { type: String, default: '' },
  termsAndConditions: { type: String, default: '' },
  
  // Hero/Banner Section
  heroEnabled: { type: Boolean, default: true },
  heroTitle: { type: String, default: 'Welcome to Our Store' },
  heroSubtitle: { type: String, default: 'Discover amazing products at great prices' },
  heroBgColor: { type: String, default: '#3b82f6' },
  heroTextColor: { type: String, default: '#ffffff' },
  heroButtonText: { type: String, default: 'Shop Now' },
  heroButtonBg: { type: String, default: '#ffffff' },
  heroButtonTextColor: { type: String, default: '#3b82f6' },
  
  // Announcement Banner
  announcementEnabled: { type: Boolean, default: false },
  announcementText: { type: String, default: 'Free shipping on orders over ₹1000!' },
  announcementBgColor: { type: String, default: '#10b981' },
  announcementTextColor: { type: String, default: '#ffffff' },

  // Chatbot & Live Support
  chatEnabled: { type: Boolean, default: true },
  consumerChatEnabled: { type: Boolean, default: true },
  chatBotEnabled: { type: Boolean, default: true },
  chatBotName: { type: String, default: 'ShopBot' },
  chatBotIntroMessage: { type: String, default: '' },
  chatJoinMessage: { type: String, default: 'An agent has joined your chat and will respond shortly.' },
  chatEndMessage: { type: String, default: 'Thank you for chatting with us. If you need anything else, we are here to help!' },
  telegramEnabled: { type: Boolean, default: false },
  telegramBotToken: { type: String, default: '' },
  telegramAdminIds: { type: String, default: '' },

  // Welcome Section
  welcomeEnabled: { type: Boolean, default: true },
  welcomeTitle: { type: String, default: 'Welcome to Our Store' },
  welcomeSubtitle: { type: String, default: 'High-quality products at unbeatable prices' },
  welcomeBgColor: { type: String, default: '#ffffff' },
  welcomeTextColor: { type: String, default: '#1e293b' },
  
  // Features Section
  featuresEnabled: { type: Boolean, default: true },
  feature1Icon: { type: String, default: '🚚' },
  feature1Title: { type: String, default: 'Free Shipping' },
  feature1Text: { type: String, default: 'On orders over ₹1000' },
  feature2Icon: { type: String, default: '🔒' },
  feature2Title: { type: String, default: 'Secure Payment' },
  feature2Text: { type: String, default: '100% secure checkout' },
  feature3Icon: { type: String, default: '💯' },
  feature3Title: { type: String, default: 'Quality Assured' },
  feature3Text: { type: String, default: 'All products checked' },
  feature4Icon: { type: String, default: '📞' },
  feature4Title: { type: String, default: '24/7 Support' },
  feature4Text: { type: String, default: 'Dedicated support team' },
  featureBgColor: { type: String, default: '#f1f5f9' },
  featureCardBg: { type: String, default: '#ffffff' },
  featureTextColor: { type: String, default: '#475569' },
  
  // Product Card Colors
  productCardBg: { type: String, default: '#ffffff' },
  productCardBorder: { type: String, default: '#e2e8f0' },
  productCardHoverBg: { type: String, default: '#f8fafc' },
  productPriceColor: { type: String, default: '#3b82f6' },
  productTitleColor: { type: String, default: '#1e293b' },
  
  // Weekly Schedule
  weeklySchedule: {
    type: [
      {
        day: { type: Number },
        dayName: { type: String },
        active: { type: Boolean, default: true },
        openTime: { type: String, default: '09:00' },
        closeTime: { type: String, default: '18:00' },
      },
    ],
    default: [
      { day: 0, dayName: 'Sunday', active: true, openTime: '09:00', closeTime: '18:00' },
      { day: 1, dayName: 'Monday', active: true, openTime: '09:00', closeTime: '18:00' },
      { day: 2, dayName: 'Tuesday', active: true, openTime: '09:00', closeTime: '18:00' },
      { day: 3, dayName: 'Wednesday', active: true, openTime: '09:00', closeTime: '18:00' },
      { day: 4, dayName: 'Thursday', active: true, openTime: '09:00', closeTime: '18:00' },
      { day: 5, dayName: 'Friday', active: true, openTime: '09:00', closeTime: '18:00' },
      { day: 6, dayName: 'Saturday', active: true, openTime: '09:00', closeTime: '18:00' },
    ],
  },
  
  // Payment verification settings
  paymentVerificationStartTime: { type: String, default: '09:00' },
  paymentVerificationEndTime: { type: String, default: '17:00' },

  // Referral settings
  referralEnabled: { type: Boolean, default: true },
  referralCouponAmount: { type: Number, default: 100 },
  referralCouponDays: { type: Number, default: 30 },
  bargainCouponDays: { type: Number, default: 3 },
  biddingCouponDays: { type: Number, default: 2 },
  bargainEnabled: { type: Boolean, default: false },
  biddingEnabled: { type: Boolean, default: false },
  referralCouponUsageLimit: { type: Number, default: 1 },
  inviteeDiscountAmount: { type: Number, default: 50 },
  inviteeDiscountDays: { type: Number, default: 30 },
  inviteeDiscountUsageLimit: { type: Number, default: 1 },
  
  // Shipping charges settings
  freeShippingThreshold: { type: Number, default: 0 },
  defaultShippingCharge: { type: Number, default: 0 },
  stateShippingCharges: { type: mongoose.Schema.Types.Mixed, default: {} },
  
  // Customization History (for reset feature)
  customizationHistory: {
    type: [{
      timestamp: { type: Date, default: Date.now },
      settings: { type: mongoose.Schema.Types.Mixed }
    }],
    default: []
  },
  // Online Payment Toggle
  onlinePaymentsEnabled: { type: Boolean, default: true },
  
  // Payment Gateway Settings
  cashfreeEnabled: { type: Boolean, default: true },
  razorpayEnabled: { type: Boolean, default: false },
});

export default mongoose.models.BusinessSettings || mongoose.model('BusinessSettings', BusinessSettingsSchema);