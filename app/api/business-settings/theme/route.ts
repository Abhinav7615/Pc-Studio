import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import dbConnect from '@/lib/mongodb';
import BusinessSettings from '@/models/BusinessSettings';
import { createNotificationAndPush } from '@/lib/notifications';
import { THEME_PRESETS } from '@/lib/themePresets';
import { LOADING_GADGETS } from '@/lib/animationSettings';
import {
  isAuthShowcaseDeviceId,
  isAuthShowcaseImagePath,
  type AuthShowcaseSettings,
} from '@/lib/authShowcaseSettings';

function toBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value === 'true';
  return false;
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !['admin', 'staff'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const body = await request.json();
    const selectedPreset = THEME_PRESETS.find((preset) => preset.id === body.themePreset);
    if (body.themePreset && body.themePreset !== 'custom' && !selectedPreset) {
      return NextResponse.json({ error: 'Invalid theme preset' }, { status: 400 });
    }
    for (const field of [
      'siteAnimationsEnabled',
      'authAnimationsEnabled',
      'loadingAnimationsEnabled',
    ] as const) {
      if (body[field] !== undefined && typeof body[field] !== 'boolean') {
        return NextResponse.json({ error: `Invalid ${field} value` }, { status: 400 });
      }
    }
    if (body.loadingGadgetMode !== undefined && !['all', 'single'].includes(body.loadingGadgetMode)) {
      return NextResponse.json({ error: 'Invalid loading gadget mode' }, { status: 400 });
    }
    if (
      body.loadingGadget !== undefined &&
      !LOADING_GADGETS.some(({ id }) => id === body.loadingGadget)
    ) {
      return NextResponse.json({ error: 'Invalid loading gadget' }, { status: 400 });
    }
    if (
      body.authShowcaseAnimationsEnabled !== undefined &&
      typeof body.authShowcaseAnimationsEnabled !== 'boolean'
    ) {
      return NextResponse.json({ error: 'Invalid showcase animation setting' }, { status: 400 });
    }

    const showcaseTextLimits: Record<keyof AuthShowcaseSettings, number> = {
      authShowcaseAnimationsEnabled: 0,
      authShowcaseBrandTitle: 60,
      authShowcaseBrandSubtitle: 100,
      authShowcaseLoginEyebrow: 50,
      authShowcaseLoginTitle: 100,
      authShowcaseLoginDescription: 240,
      authShowcaseRegisterEyebrow: 50,
      authShowcaseRegisterTitle: 100,
      authShowcaseRegisterDescription: 240,
      authShowcaseFeatureOne: 100,
      authShowcaseFeatureTwo: 100,
      authShowcaseFeatureThree: 100,
      authShowcaseFooter: 120,
      authShowcaseDeviceOne: 0,
      authShowcaseDeviceTwo: 0,
      authShowcaseDeviceOneImage: 0,
      authShowcaseDeviceTwoImage: 0,
    };

    for (const [field, maxLength] of Object.entries(showcaseTextLimits)) {
      const value = body[field];
      if (value !== undefined && maxLength > 0 && (typeof value !== 'string' || value.length > maxLength)) {
        return NextResponse.json({ error: `Invalid ${field}; maximum length is ${maxLength}` }, { status: 400 });
      }
    }

    for (const field of ['authShowcaseDeviceOne', 'authShowcaseDeviceTwo'] as const) {
      if (body[field] !== undefined && !isAuthShowcaseDeviceId(body[field])) {
        return NextResponse.json({ error: `Invalid ${field}` }, { status: 400 });
      }
    }
    for (const field of ['authShowcaseDeviceOneImage', 'authShowcaseDeviceTwoImage'] as const) {
      if (body[field] !== undefined && !isAuthShowcaseImagePath(body[field])) {
        return NextResponse.json({ error: `Invalid ${field}` }, { status: 400 });
      }
    }
    let settings = await BusinessSettings.findOne();

    if (!settings) {
      settings = new BusinessSettings();
    }
    if (
      (body.authShowcaseDeviceOne === 'custom' &&
        !(body.authShowcaseDeviceOneImage || settings.authShowcaseDeviceOneImage)) ||
      (body.authShowcaseDeviceTwo === 'custom' &&
        !(body.authShowcaseDeviceTwoImage || settings.authShowcaseDeviceTwoImage))
    ) {
      return NextResponse.json({ error: 'Upload a custom device image before selecting it.' }, { status: 400 });
    }

    // Save current settings to history before updating
    const currentThemeSettings = {
      themePreset: settings.themePreset,
      siteAnimationsEnabled: settings.siteAnimationsEnabled,
      authAnimationsEnabled: settings.authAnimationsEnabled,
      loadingAnimationsEnabled: settings.loadingAnimationsEnabled,
      loadingGadgetMode: settings.loadingGadgetMode,
      loadingGadget: settings.loadingGadget,
      authShowcaseAnimationsEnabled: settings.authShowcaseAnimationsEnabled,
      authShowcaseBrandTitle: settings.authShowcaseBrandTitle,
      authShowcaseBrandSubtitle: settings.authShowcaseBrandSubtitle,
      authShowcaseLoginEyebrow: settings.authShowcaseLoginEyebrow,
      authShowcaseLoginTitle: settings.authShowcaseLoginTitle,
      authShowcaseLoginDescription: settings.authShowcaseLoginDescription,
      authShowcaseRegisterEyebrow: settings.authShowcaseRegisterEyebrow,
      authShowcaseRegisterTitle: settings.authShowcaseRegisterTitle,
      authShowcaseRegisterDescription: settings.authShowcaseRegisterDescription,
      authShowcaseFeatureOne: settings.authShowcaseFeatureOne,
      authShowcaseFeatureTwo: settings.authShowcaseFeatureTwo,
      authShowcaseFeatureThree: settings.authShowcaseFeatureThree,
      authShowcaseFooter: settings.authShowcaseFooter,
      authShowcaseDeviceOne: settings.authShowcaseDeviceOne,
      authShowcaseDeviceTwo: settings.authShowcaseDeviceTwo,
      authShowcaseDeviceOneImage: settings.authShowcaseDeviceOneImage,
      authShowcaseDeviceTwoImage: settings.authShowcaseDeviceTwoImage,
      primaryColor: settings.primaryColor,
      secondaryColor: settings.secondaryColor,
      accentColor: settings.accentColor,
      backgroundColor: settings.backgroundColor,
      textColor: settings.textColor,
      headingColor: settings.headingColor,
      websiteNameColor: settings.websiteNameColor,
      headerBgColor: settings.headerBgColor,
      footerBgColor: settings.footerBgColor,
      footerTextColor: settings.footerTextColor,
      cardColor: settings.cardColor,
      cardBorderColor: settings.cardBorderColor,
      buttonPrimaryBg: settings.buttonPrimaryBg,
      buttonPrimaryText: settings.buttonPrimaryText,
      buttonSecondaryBg: settings.buttonSecondaryBg,
      buttonSecondaryText: settings.buttonSecondaryText,
      productCardBg: settings.productCardBg,
      productCardBorder: settings.productCardBorder,
      productPriceColor: settings.productPriceColor,
      productTitleColor: settings.productTitleColor,
      featureBgColor: settings.featureBgColor,
      featureCardBg: settings.featureCardBg,
      featureTextColor: settings.featureTextColor,
      heroEnabled: settings.heroEnabled,
      heroTitle: settings.heroTitle,
      heroSubtitle: settings.heroSubtitle,
      heroBgColor: settings.heroBgColor,
      heroTextColor: settings.heroTextColor,
      heroButtonText: settings.heroButtonText,
      heroButtonBg: settings.heroButtonBg,
      heroButtonTextColor: settings.heroButtonTextColor,
      announcementEnabled: settings.announcementEnabled,
      announcementText: settings.announcementText,
      announcementBgColor: settings.announcementBgColor,
      announcementTextColor: settings.announcementTextColor,
      welcomeEnabled: settings.welcomeEnabled,
      welcomeTitle: settings.welcomeTitle,
      welcomeSubtitle: settings.welcomeSubtitle,
      welcomeBgColor: settings.welcomeBgColor,
      welcomeTextColor: settings.welcomeTextColor,
      featuresEnabled: settings.featuresEnabled,
      feature1Icon: settings.feature1Icon,
      feature1Title: settings.feature1Title,
      feature1Text: settings.feature1Text,
      feature2Icon: settings.feature2Icon,
      feature2Title: settings.feature2Title,
      feature2Text: settings.feature2Text,
      feature3Icon: settings.feature3Icon,
      feature3Title: settings.feature3Title,
      feature3Text: settings.feature3Text,
      feature4Icon: settings.feature4Icon,
      feature4Title: settings.feature4Title,
      feature4Text: settings.feature4Text,
      fontFamily: settings.fontFamily,
      headingFontFamily: settings.headingFontFamily,
      buttonRadius: settings.buttonRadius,
      cardRadius: settings.cardRadius,
      containerMaxWidth: settings.containerMaxWidth,
      categoryFilterEnabled: settings.categoryFilterEnabled,
    };

    // Add current settings to history
    const history = settings.customizationHistory || [];
    history.push({
      timestamp: new Date(),
      settings: currentThemeSettings,
    });

    // Keep only last 3 history items
    if (history.length > 3) {
      history.shift();
    }

    settings.customizationHistory = history;

    // Update theme settings explicitly to ensure booleans are saved
    if (body.themePreset !== undefined) settings.themePreset = selectedPreset?.id || 'custom';
    if (body.siteAnimationsEnabled !== undefined) {
      settings.siteAnimationsEnabled = toBoolean(body.siteAnimationsEnabled);
    }
    if (body.authAnimationsEnabled !== undefined) {
      settings.authAnimationsEnabled = toBoolean(body.authAnimationsEnabled);
    }
    if (body.loadingAnimationsEnabled !== undefined) {
      settings.loadingAnimationsEnabled = toBoolean(body.loadingAnimationsEnabled);
    }
    if (body.loadingGadgetMode !== undefined) settings.loadingGadgetMode = body.loadingGadgetMode;
    if (body.loadingGadget !== undefined) settings.loadingGadget = body.loadingGadget;
    if (body.authShowcaseBrandTitle !== undefined) settings.authShowcaseBrandTitle = body.authShowcaseBrandTitle.trim();
    if (body.authShowcaseBrandSubtitle !== undefined) settings.authShowcaseBrandSubtitle = body.authShowcaseBrandSubtitle.trim();
    if (body.authShowcaseLoginEyebrow !== undefined) settings.authShowcaseLoginEyebrow = body.authShowcaseLoginEyebrow.trim();
    if (body.authShowcaseLoginTitle !== undefined) settings.authShowcaseLoginTitle = body.authShowcaseLoginTitle.trim();
    if (body.authShowcaseLoginDescription !== undefined) settings.authShowcaseLoginDescription = body.authShowcaseLoginDescription.trim();
    if (body.authShowcaseRegisterEyebrow !== undefined) settings.authShowcaseRegisterEyebrow = body.authShowcaseRegisterEyebrow.trim();
    if (body.authShowcaseRegisterTitle !== undefined) settings.authShowcaseRegisterTitle = body.authShowcaseRegisterTitle.trim();
    if (body.authShowcaseRegisterDescription !== undefined) settings.authShowcaseRegisterDescription = body.authShowcaseRegisterDescription.trim();
    if (body.authShowcaseFeatureOne !== undefined) settings.authShowcaseFeatureOne = body.authShowcaseFeatureOne.trim();
    if (body.authShowcaseFeatureTwo !== undefined) settings.authShowcaseFeatureTwo = body.authShowcaseFeatureTwo.trim();
    if (body.authShowcaseFeatureThree !== undefined) settings.authShowcaseFeatureThree = body.authShowcaseFeatureThree.trim();
    if (body.authShowcaseFooter !== undefined) settings.authShowcaseFooter = body.authShowcaseFooter.trim();
    if (body.authShowcaseDeviceOne !== undefined) settings.authShowcaseDeviceOne = body.authShowcaseDeviceOne;
    if (body.authShowcaseDeviceTwo !== undefined) settings.authShowcaseDeviceTwo = body.authShowcaseDeviceTwo;
    if (body.authShowcaseDeviceOneImage !== undefined) settings.authShowcaseDeviceOneImage = body.authShowcaseDeviceOneImage;
    if (body.authShowcaseDeviceTwoImage !== undefined) settings.authShowcaseDeviceTwoImage = body.authShowcaseDeviceTwoImage;
    if (body.authShowcaseAnimationsEnabled !== undefined) {
      settings.authShowcaseAnimationsEnabled = body.authShowcaseAnimationsEnabled;
    }
    settings.primaryColor = body.primaryColor;
    settings.secondaryColor = body.secondaryColor;
    settings.accentColor = body.accentColor;
    settings.backgroundColor = body.backgroundColor;
    settings.textColor = body.textColor;
    settings.headingColor = body.headingColor;
    settings.websiteNameColor = body.websiteNameColor;
    settings.headerBgColor = body.headerBgColor;
    settings.footerBgColor = body.footerBgColor;
    if (body.footerTextColor !== undefined) settings.footerTextColor = body.footerTextColor;
    settings.cardColor = body.cardColor;
    settings.cardBorderColor = body.cardBorderColor;
    settings.buttonPrimaryBg = body.buttonPrimaryBg;
    settings.buttonPrimaryText = body.buttonPrimaryText;
    settings.buttonSecondaryBg = body.buttonSecondaryBg;
    settings.buttonSecondaryText = body.buttonSecondaryText;
    settings.productCardBg = body.productCardBg;
    settings.productCardBorder = body.productCardBorder;
    settings.productPriceColor = body.productPriceColor;
    settings.productTitleColor = body.productTitleColor;
    settings.featureBgColor = body.featureBgColor;
    settings.featureCardBg = body.featureCardBg;
    settings.featureTextColor = body.featureTextColor;
    // Preserve category filter flag if present in theme update
    if (body.categoryFilterEnabled !== undefined) {
      settings.categoryFilterEnabled = toBoolean(body.categoryFilterEnabled);
    }
    settings.heroEnabled = toBoolean(body.heroEnabled);
    settings.heroTitle = body.heroTitle;
    settings.heroSubtitle = body.heroSubtitle;
    settings.heroBgColor = body.heroBgColor;
    settings.heroTextColor = body.heroTextColor;
    settings.heroButtonText = body.heroButtonText;
    settings.heroButtonBg = body.heroButtonBg;
    settings.heroButtonTextColor = body.heroButtonTextColor;
    const announcementEnabled = toBoolean(body.announcementEnabled);
    const announcementEnabledChanged = settings.announcementEnabled !== announcementEnabled;
    const announcementTextChanged = settings.announcementText !== body.announcementText;
    settings.announcementEnabled = announcementEnabled;
    settings.announcementText = body.announcementText;
    settings.announcementBgColor = body.announcementBgColor;
    settings.announcementTextColor = body.announcementTextColor;
    settings.welcomeEnabled = toBoolean(body.welcomeEnabled);
    settings.welcomeTitle = body.welcomeTitle;
    settings.welcomeSubtitle = body.welcomeSubtitle;
    settings.welcomeBgColor = body.welcomeBgColor;
    settings.welcomeTextColor = body.welcomeTextColor;
    settings.featuresEnabled = toBoolean(body.featuresEnabled);
    settings.feature1Icon = body.feature1Icon;
    settings.feature1Title = body.feature1Title;
    settings.feature1Text = body.feature1Text;
    settings.feature2Icon = body.feature2Icon;
    settings.feature2Title = body.feature2Title;
    settings.feature2Text = body.feature2Text;
    settings.feature3Icon = body.feature3Icon;
    settings.feature3Title = body.feature3Title;
    settings.feature3Text = body.feature3Text;
    settings.feature4Icon = body.feature4Icon;
    settings.feature4Title = body.feature4Title;
    settings.feature4Text = body.feature4Text;
    settings.fontFamily = body.fontFamily;
    settings.headingFontFamily = body.headingFontFamily;
    settings.buttonRadius = body.buttonRadius;
    settings.cardRadius = body.cardRadius;
    settings.containerMaxWidth = body.containerMaxWidth;

    await settings.save();

    if (settings.announcementEnabled && (announcementEnabledChanged || announcementTextChanged)) {
      await createNotificationAndPush({
        type: 'admin-message',
        userId: null,
        message: `Announcement updated: ${settings.announcementText}`,
        meta: { announcementEnabled: settings.announcementEnabled },
      });
    }

    return NextResponse.json(settings, { status: 200 });
  } catch (error) {
    console.error('Theme PUT Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
