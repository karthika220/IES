# Quick GTM Configuration Guide

## Your IDs:
- **GTM Container ID**: `GTM-WQMZHPH6` ✅ (Already installed in code)
- **GA4 Measurement ID**: `G-2STZE9SXY8`

---

## Step 1: Configure GA4 in GTM

1. Go to [Google Tag Manager](https://tagmanager.google.com/)
2. Select your container: **GTM-WQMZHPH6**
3. Go to **Tags** → **New**
4. Tag Configuration: **Google Analytics: GA4 Configuration**
5. Measurement ID: `G-2STZE9SXY8`
6. Triggering: **All Pages**
7. Name: `GA4 Configuration`
8. **Save** → **Submit** → **Publish**

---

## Step 2: Set Up Form Conversion Event

1. **Tags** → **New**
2. Tag Configuration: **Google Analytics: GA4 Event**
3. Configuration Tag: Select `GA4 Configuration`
4. Event Name: `form_conversion`
5. Event Parameters:
   - `conversion_type`: `form_submission`
   - `form_name`: `{{Form Name}}`
   - `form_location`: `{{Form Location}}`
   - `course_selected`: `{{Course Selected}}`
   - `conversion_value`: `1`
6. Triggering: **New** → **Custom Event**
   - Event name: `form_conversion`
7. Name: `GA4 - Form Conversion`
8. **Save**

---

## Step 3: Set Up WhatsApp Conversion Event

1. **Tags** → **New**
2. Tag Configuration: **Google Analytics: GA4 Event**
3. Configuration Tag: Select `GA4 Configuration`
4. Event Name: `whatsapp_conversion`
5. Event Parameters:
   - `conversion_type`: `whatsapp`
   - `button_location`: `{{Button Location}}`
   - `conversion_value`: `1`
6. Triggering: **New** → **Custom Event**
   - Event name: `whatsapp_conversion`
7. Name: `GA4 - WhatsApp Conversion`
8. **Save**

---

## Step 4: Set Up Call Conversion Event

1. **Tags** → **New**
2. Tag Configuration: **Google Analytics: GA4 Event**
3. Configuration Tag: Select `GA4 Configuration`
4. Event Name: `call_conversion`
5. Event Parameters:
   - `conversion_type`: `call`
   - `button_location`: `{{Button Location}}`
   - `conversion_value`: `1`
6. Triggering: **New** → **Custom Event**
   - Event name: `call_conversion`
7. Name: `GA4 - Call Conversion`
8. **Save**

---

## Step 5: Create Data Layer Variables (Optional but Recommended)

1. Go to **Variables** → **User-Defined Variables** → **New**
2. Create these variables:

   **Variable 1:**
   - Variable Name: `Form Name`
   - Variable Type: **Data Layer Variable**
   - Data Layer Variable Name: `form_name`

   **Variable 2:**
   - Variable Name: `Form Location`
   - Variable Type: **Data Layer Variable**
   - Data Layer Variable Name: `form_location`

   **Variable 3:**
   - Variable Name: `Course Selected`
   - Variable Type: **Data Layer Variable**
   - Data Layer Variable Name: `course_selected`

   **Variable 4:**
   - Variable Name: `Button Location`
   - Variable Type: **Data Layer Variable**
   - Data Layer Variable Name: `button_location`

3. **Save** each variable

---

## Step 6: Set Up Google Ads Conversions

### Option A: GA4 Import (Recommended - Easiest)

1. Go to [Google Ads](https://ads.google.com/)
2. **Tools & Settings** → **Conversions**
3. **+ New conversion action** → **Import**
4. Select **Google Analytics 4**
5. Select your GA4 property (with ID `G-2STZE9SXY8`)
6. Import these events:
   - ✅ `form_conversion`
   - ✅ `whatsapp_conversion`
   - ✅ `call_conversion`
7. Complete setup

**Note**: If using GA4 Import, you can remove the Google Ads conversion code from `script.js` (the lines with `'send_to'`).

### Option B: Direct Google Ads Conversion Tags

1. Create 3 conversion actions in Google Ads:
   - Form Submission
   - WhatsApp Click
   - Phone Call Click

2. For each conversion, create a tag in GTM:
   - Tag Type: **Google Ads: Conversion Tracking**
   - Enter Conversion ID and Label
   - Trigger: Custom Event matching the conversion type

3. Update conversion IDs in `script.js`:
   - Find: `'send_to': 'AW-CONVERSION_ID/FORM_CONVERSION_LABEL'`
   - Replace with your actual conversion ID and label

---

## Step 7: Test & Publish

1. Click **Preview** in GTM
2. Enter your website URL
3. Test:
   - Submit a form → Should see `form_conversion`
   - Click WhatsApp → Should see `whatsapp_conversion`
   - Click Call → Should see `call_conversion`
4. Check GA4 Real-time reports
5. If everything works: **Submit** → **Publish**

---

## Quick Checklist

- [ ] GA4 Configuration tag created with ID `G-2STZE9SXY8`
- [ ] Form conversion event tag created
- [ ] WhatsApp conversion event tag created
- [ ] Call conversion event tag created
- [ ] Data Layer Variables created (optional)
- [ ] Google Ads conversions set up (GA4 Import or Direct)
- [ ] Tested in GTM Preview mode
- [ ] Published GTM container

---

## Need Help?

- Check events in GTM Preview mode
- Verify GA4 Real-time reports
- Check browser console for errors
- See full guide: `GTM_SETUP.md`
