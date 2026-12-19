import { Hono } from 'hono'
import { cors } from 'hono/cors'
import fs from 'node:fs'
import path from 'node:path'
import { Layout } from './components/layout'
import { PageHeader } from './components/page-header'
import { HomePage } from './pages/home'
import { BScNursingPage } from './pages/academics'
import { FacilitiesPage } from './pages/facilities'
import { InnovationPage, AboutPage, ContactPage, AdmissionsPage } from './pages/remaining'
import { MandatoryDisclosurePage } from './pages/mandatory-disclosure'
import { GalleryPage, SportsClubsPage, BrochurePage } from './pages/gallery-sports'
import { TransportPage } from './pages/transport'
import { EventsPage } from './pages/events'
import { SuccessStoriesPage } from './pages/success-stories'

const app = new Hono()

// Diagnostic route
app.get('/health', (c) => c.text('Hono is running!'))
app.get('/api/test', (c) => c.json({ status: 'ok', runtime: 'edge' }))

// Enable CORS for API routes
app.use('/api/*', cors())

const otpStore = new Map<string, { otp: string; expiresAt: number }>()

function loadDotEnv(): Record<string, string> {
  const result: Record<string, string> = {}
  try {
    const envPath = path.join(process.cwd(), '.env')
    if (!fs.existsSync(envPath)) return result
    const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/)
    for (const raw of lines) {
      const line = raw.trim()
      if (!line || line.startsWith('#') || !line.includes('=')) continue
      const idx = line.indexOf('=')
      const key = line.slice(0, idx).trim()
      const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
      result[key] = val
    }
  } catch {}
  return result
}

function getPhoneDigits(value: unknown): string {
  const digits = String(value || '').replace(/\D/g, '')
  return digits.length >= 10 ? digits.slice(-10) : ''
}

app.post('/api/send-otp', async (c) => {
  try {
    const body = await c.req.json().catch(() => ({}))
    const phone = getPhoneDigits(body?.phone)
    if (!phone) {
      return c.json({ success: false, message: 'Please enter a valid 10-digit WhatsApp number.' }, 400)
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000))
    otpStore.set(phone, { otp, expiresAt: Date.now() + 5 * 60 * 1000 })

    const dotEnv = loadDotEnv()
    const apiKey = process.env.PAYPERWA_API_KEY || dotEnv.PAYPERWA_API_KEY || ''
    if (!apiKey) {
      return c.json({ success: true, development: true, otp, message: 'OTP generated (dev mode).' })
    }

    const baseUrl = (process.env.PAYPERWA_BASE_URL || dotEnv.PAYPERWA_BASE_URL || 'https://payperwa.com/api/v1').replace(/\/$/, '')
    const res = await fetch(`${baseUrl}/messages/send`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
      },
      body: JSON.stringify({
        to: `91${phone}`,
        template_name: process.env.PAYPERWA_OTP_TEMPLATE || dotEnv.PAYPERWA_OTP_TEMPLATE || 'snsgroups_adm_otp',
        variables: [otp],
      }),
    })

    if (!res.ok) {
      const errText = await res.text().catch(() => '')
      return c.json({ success: false, message: 'Failed to send OTP via WhatsApp.', detail: errText })
    }

    return c.json({ success: true, message: 'OTP sent to your WhatsApp number.' })
  } catch (err) {
    return c.json({ success: false, message: 'Error sending OTP.' }, 500)
  }
})

app.post('/api/verify-otp', async (c) => {
  try {
    const body = await c.req.json().catch(() => ({}))
    const phone = getPhoneDigits(body?.phone)
    const otp = String(body?.otp || '').trim()
    const record = otpStore.get(phone)

    if (!phone || !otp) {
      return c.json({ success: false, message: 'Phone and OTP are required.' }, 400)
    }
    if (!record || Date.now() > record.expiresAt) {
      return c.json({ success: false, message: 'OTP expired. Please request a new one.' }, 400)
    }
    if (record.otp !== otp) {
      return c.json({ success: false, message: 'Invalid OTP. Please try again.' }, 400)
    }

    otpStore.delete(phone)
    return c.json({ success: true, message: 'OTP verified successfully.' })
  } catch (err) {
    return c.json({ success: false, message: 'Error verifying OTP.' }, 500)
  }
})

// API route for admission inquiry
app.post('/api/admission-inquiry', async (c) => {
    const data = await c.req.json()
    console.log('Admission Inquiry:', data)

    // In production, you would send email or save to database
    return c.json({
        success: true,
        message: 'Thank you! Our admissions team will contact you within 24 hours.'
    })
})

// Home Page
app.get('/', (c) => {
    return c.html(Layout(HomePage(), 'Home', 'home'))
})

// Academic Program Pages
app.get('/academics/bsc-nursing', (c) => {
    return c.html(Layout(BScNursingPage(), 'B.Sc. Nursing', 'academics-bsc-nursing'))
})

app.get('/academics/curriculum', (c) => c.redirect('/academics/bsc-nursing', 301))

app.get('/academics/clinical-connect', (c) => c.redirect('/academics/bsc-nursing', 301))

// Redirect old school routes to new nursing pages
app.get('/academics/pre-primary', (c) => c.redirect('/academics/bsc-nursing', 301))
app.get('/academics/primary', (c) => c.redirect('/academics/curriculum', 301))
app.get('/academics/middle', (c) => c.redirect('/academics/clinical-connect', 301))
app.get('/academics/secondary', (c) => c.redirect('/academics/bsc-nursing', 301))
app.get('/academics/senior-secondary', (c) => c.redirect('/academics/bsc-nursing', 301))

// Facilities Page
app.get('/facilities', (c) => {
    return c.html(Layout(FacilitiesPage(), 'Facilities', 'facilities'))
})

// Innovation Hub Page
app.get('/innovation', (c) => {
    return c.html(Layout(InnovationPage(), 'Innovation Hub', 'innovation'))
})

// About Page
app.get('/about', (c) => {
    return c.html(Layout(AboutPage(), 'About Us', 'about'))
})

// Contact Page
app.get('/contact', (c) => {
    return c.html(Layout(ContactPage(), 'Contact Us', 'contact'))
})

// Mandatory Disclosure Page
app.get('/mandatory-disclosure', (c) => {
    return c.html(Layout(MandatoryDisclosurePage(), 'Mandatory Disclosure', 'mandatory-disclosure'))
})

// Admissions Page
app.get('/admissions', (c) => {
    return c.html(Layout(AdmissionsPage(), 'Admissions', 'admissions'))
})

// Gallery Page
app.get('/gallery', (c) => {
    return c.html(Layout(GalleryPage(), 'Campus Gallery', 'gallery'))
})

// Sports & Clubs Page
app.get('/sports-clubs', (c) => {
    return c.html(Layout(SportsClubsPage(), 'Sports & Clubs', 'sports-clubs'))
})

// Brochure Page
app.get('/brochure', (c) => {
    return c.html(Layout(BrochurePage(), 'Digital Brochure', 'brochure'))
})

// Transport Page
app.get('/transport', (c) => {
    return c.html(Layout(TransportPage(), 'Transport Services', 'transport'))
})

// Events & Celebrations Page
app.get('/events', (c) => {
    return c.html(Layout(EventsPage(), 'Events & Celebrations', 'events'))
})

// Success Stories Page
app.get('/success-stories', (c) => {
    return c.html(Layout(SuccessStoriesPage(), 'Success Stories', 'success-stories'))
})

export default app
