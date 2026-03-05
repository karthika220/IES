# Google Tag Manager (GTM) Setup Guide - Accurate Conversion Tracking

This guide explains how to set up Google Tag Manager, GA4, and Google Ads conversion tracking for the IES Landing Page with **extremely accurate** conversion tracking.

## Important: Conversion Tracking Accuracy

The tracking is designed for maximum accuracy:
- **Form Submissions**: Only tracked when the thank you page is actually shown (successful submission)
- **WhatsApp Clicks**: All WhatsApp buttons grouped into ONE conversion event
- **Call Clicks**: All call buttons grouped into ONE conversion event

This ensures no double-counting and accurate campaign optimization.

---

## Step 1: Get Your GTM Container ID

1. Go to [Google Tag Manager](https://tagmanager.google.com/)
2. Create a new container or select an existing one
3. Copy your Container ID (format: `GTM-XXXXXXX`)
4. Replace `GTM-XXXXXXX` in `index.html` (appears twice: in `<head>` and `<noscript>`)

---

## Step 2: Set Up GA4 Configuration Tag in GTM

1. In GTM, go to **Tags** → **New**
2. Tag Configuration: Choose **Google Analytics: GA4 Configuration**
3. Enter your **Measurement ID** (format: `G-XXXXXXXXXX`)
   - Get this from [Google Analytics](https://analytics.google.com/)
   - Admin → Data Streams → Select your stream → Copy Measurement ID
4. Triggering: Choose **All Pages**
5. Save and publish

---

## Step 3: Set Up Three Conversion Events

### Conversion Event 1: Form Submission (`form_conversion`)

**Important**: This event fires ONLY when the thank you page is shown, ensuring accurate tracking.

1. In GTM, go to **Tags** → **New**
2. Tag Configuration: Choose **Google Analytics: GA4 Event**
3. Configuration Tag: Select your GA4 Configuration tag
4. Event Name: `form_conversion`
5. Event Parameters:
   - `conversion_type`: `form_submission`
   - `form_name`: `{{Form Name}}` (Data Layer Variable)
   - `form_location`: `{{Form Location}}` (Data Layer Variable)
   - `course_selected`: `{{Course Selected}}` (Data Layer Variable)
   - `conversion_value`: `1`
6. Triggering: Create a new trigger
   - Trigger Type: **Custom Event**
   - Event name: `form_conversion`
7. Save

### Conversion Event 2: WhatsApp Click (`whatsapp_conversion`)

**Important**: All WhatsApp buttons (header, floating, thank you page) trigger the SAME conversion event.

1. In GTM, go to **Tags** → **New**
2. Tag Configuration: Choose **Google Analytics: GA4 Event**
3. Configuration Tag: Select your GA4 Configuration tag
4. Event Name: `whatsapp_conversion`
5. Event Parameters:
   - `conversion_type`: `whatsapp`
   - `button_location`: `{{Button Location}}` (Data Layer Variable)
   - `conversion_value`: `1`
6. Triggering: Create a new trigger
   - Trigger Type: **Custom Event**
   - Event name: `whatsapp_conversion`
7. Save

### Conversion Event 3: Call Click (`call_conversion`)

**Important**: All call buttons trigger the SAME conversion event.

1. In GTM, go to **Tags** → **New**
2. Tag Configuration: Choose **Google Analytics: GA4 Event**
3. Configuration Tag: Select your GA4 Configuration tag
4. Event Name: `call_conversion`
5. Event Parameters:
   - `conversion_type`: `call`
   - `button_location`: `{{Button Location}}` (Data Layer Variable)
   - `conversion_value`: `1`
6. Triggering: Create a new trigger
   - Trigger Type: **Custom Event**
   - Event name: `call_conversion`
7. Save

---

## Step 4: Create Data Layer Variables (Optional but Recommended)

To capture event parameters in GA4, create these Data Layer Variables:

1. In GTM, go to **Variables** → **User-Defined Variables** → **New**
2. Create these variables:
   - **Variable Name**: `Form Name`
     - Variable Type: **Data Layer Variable**
     - Data Layer Variable Name: `form_name`
   - **Variable Name**: `Form Location`
     - Variable Type: **Data Layer Variable**
     - Data Layer Variable Name: `form_location`
   - **Variable Name**: `Course Selected`
     - Variable Type: **Data Layer Variable**
     - Data Layer Variable Name: `course_selected`
   - **Variable Name**: `Button Location`
     - Variable Type: **Data Layer Variable**
     - Data Layer Variable Name: `button_location`
   - **Variable Name**: `Conversion Type`
     - Variable Type: **Data Layer Variable**
     - Data Layer Variable Name: `conversion_type`

---

## Step 5: Set Up Google Ads Conversion Tracking

### Option A: Direct Google Ads Conversion Tags (Recommended for Real-time Tracking)

You need to create THREE separate conversion actions in Google Ads:

#### 5.1 Form Submission Conversion

1. In Google Ads, go to **Tools & Settings** → **Conversions**
2. Click **+ New conversion action**
3. Choose **Website** → **Continue**
4. Fill in conversion details:
   - **Category**: Submit lead form
   - **Conversion name**: `Form Submission`
   - **Value**: Set as needed (or use dynamic value)
   - **Count**: **One** (to avoid double-counting)
5. Copy the **Conversion ID** and **Conversion Label**
6. In GTM, go to **Tags** → **New**
7. Tag Configuration: Choose **Google Ads: Conversion Tracking**
8. Enter your **Conversion ID** and **Conversion Label**
9. Triggering: Create a new trigger
   - Trigger Type: **Custom Event**
   - Event name: `conversion`
   - Additional Conditions: `send_to` contains `FORM_CONVERSION_LABEL` (use regex)
10. Save

#### 5.2 WhatsApp Click Conversion

1. Create another conversion action in Google Ads:
   - **Category**: Phone call lead
   - **Conversion name**: `WhatsApp Click`
   - **Count**: **One**
2. Copy the Conversion ID and Label
3. In GTM, create a new Google Ads Conversion tag
4. Triggering: Custom Event `conversion` where `send_to` contains `WHATSAPP_CONVERSION_LABEL`
5. Save

#### 5.3 Call Click Conversion

1. Create another conversion action in Google Ads:
   - **Category**: Phone call lead
   - **Conversion name**: `Phone Call Click`
   - **Count**: **One**
2. Copy the Conversion ID and Label
3. In GTM, create a new Google Ads Conversion tag
4. Triggering: Custom Event `conversion` where `send_to` contains `CALL_CONVERSION_LABEL`
5. Save

**Update Conversion IDs in script.js:**
- Find: `'send_to': 'AW-CONVERSION_ID/FORM_CONVERSION_LABEL'`
- Replace with: `'AW-123456789/AbC-dEfGhIjKlMnOpQrStUvWxYz'` (your Form Submission conversion)
- Find: `'send_to': 'AW-CONVERSION_ID/WHATSAPP_CONVERSION_LABEL'`
- Replace with: `'AW-123456789/XyZ-aBcDeFgHiJkLmNoPqRsTuVwXyZ'` (your WhatsApp conversion)
- Find: `'send_to': 'AW-CONVERSION_ID/CALL_CONVERSION_LABEL'`
- Replace with: `'AW-123456789/MnO-pQrStUvWxYzAbCdEfGhIjKlMnOp'` (your Call conversion)

### Option B: GA4 Import (Simpler but Less Real-time)

1. In Google Ads, go to **Tools & Settings** → **Conversions**
2. Click **+ New conversion action**
3. Choose **Import** → **Google Analytics 4**
4. Select your GA4 property
5. Import these events:
   - `form_conversion`
   - `whatsapp_conversion`
   - `call_conversion`
6. Complete the setup

**Note**: If using GA4 Import, you can remove the Google Ads conversion event pushes from `script.js` (lines with `'send_to'`), as conversions will be imported automatically from GA4.

---

## Step 6: Test Your Setup

### Testing Checklist:

1. **Test Form Submission**:
   - Fill out and submit a form
   - Verify thank you page appears
   - Check GTM Preview mode: Should see `form_conversion` event
   - Check GA4 Real-time: Should see `form_conversion` event
   - Verify no duplicate events

2. **Test WhatsApp Click**:
   - Click any WhatsApp button (header, floating, thank you page)
   - Check GTM Preview mode: Should see `whatsapp_conversion` event
   - Check GA4 Real-time: Should see `whatsapp_conversion` event
   - Verify all WhatsApp buttons trigger the same event

3. **Test Call Click**:
   - Click the call button (floating)
   - Check GTM Preview mode: Should see `call_conversion` event
   - Check GA4 Real-time: Should see `call_conversion` event

4. **Verify Google Ads Conversions**:
   - Wait 24-48 hours for conversions to appear
   - Check Google Ads → Conversions
   - Verify all three conversion types are tracking

---

## Conversion Events Summary

| Event Name | When It Fires | Conversion Type | Google Ads Category |
|------------|---------------|-----------------|---------------------|
| `form_conversion` | When thank you page is shown | `form_submission` | Submit lead form |
| `whatsapp_conversion` | When any WhatsApp button is clicked | `whatsapp` | Phone call lead |
| `call_conversion` | When any call button is clicked | `call` | Phone call lead |

---

## Key Features for Accurate Tracking

✅ **No Double-Counting**: Each conversion fires only once per action  
✅ **Thank You Page Verification**: Form conversions only fire when thank you page is shown  
✅ **Unified Events**: All WhatsApp buttons → one event, all call buttons → one event  
✅ **Detailed Parameters**: Includes form location, course selected, button location for better reporting  
✅ **Google Ads Ready**: Direct conversion tracking for real-time optimization  

---

## Custom Dimensions in GA4 (Recommended)

Create these custom dimensions in GA4 for better reporting:

1. Go to GA4 → Admin → Custom Definitions → Custom Dimensions
2. Create:
   - **Form Location** (Event-scoped)
   - **Course Selected** (Event-scoped)
   - **Button Location** (Event-scoped)
   - **Conversion Type** (Event-scoped)

---

## Reporting & Optimization

### GA4 Reports:
- **Conversions**: Go to Reports → Engagement → Conversions
- Filter by `conversion_type` to see breakdown
- Use `form_location` to see which form performs best
- Use `course_selected` to see course preferences

### Google Ads:
- Use conversion data to optimize campaigns
- Set up conversion-based bidding strategies
- Create audiences based on conversion types

---

## Troubleshooting

### Events Not Firing:
1. Check GTM Preview mode
2. Verify GTM Container ID is correct
3. Check browser console for errors
4. Verify dataLayer is initialized

### Double-Counting:
1. Ensure "Count" is set to "One" in Google Ads conversions
2. Check that events fire only once per action
3. Verify thank you page shows only once per form submission

### Conversions Not Appearing in Google Ads:
1. Wait 24-48 hours for data to sync
2. Verify conversion IDs are correct in script.js
3. Check GTM tags are firing correctly
4. Verify Google Ads account is linked correctly

---

## Support

For detailed documentation:
- [GTM Help Center](https://support.google.com/tagmanager)
- [GA4 Documentation](https://support.google.com/analytics/answer/10089681)
- [Google Ads Conversion Tracking](https://support.google.com/google-ads/answer/1727054)
