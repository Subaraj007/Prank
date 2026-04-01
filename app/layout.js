export const metadata = {
  metadataBase: new URL('http://192.168.1.220:3000'),
  title: 'Sri Lanka Tamil News - Newsfirst',
  description: 'அரசாங்கத்தின் அவசர அறிவிப்பு: அனைத்து வீடுகள் சோதனைக்குக் கூடும். மேலும் விவரங்கள் உள்ளன.',
  openGraph: {
    title: 'Sri Lanka Tamil News - Newsfirst',
    description: 'அரசாங்கத்தின் அவசர அறிவிப்பு: அனைத்து வீடுகள் சோதனைக்குக் கூடும். மேலும் விவரங்கள் உள்ளன.',
    type: 'website',
    url: 'http://192.168.1.220:3000/',
    images: [
      {
        url: '/April%20fool%20image.jpg',
        width: 1200,
        height: 630,
        alt: 'April Fool News Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sri Lanka Tamil News - Newsfirst',
    description: 'அரசாங்கத்தின் அவசர அறிவிப்பு: அனைத்து வீடுகள் சோதனைக்குக் கூடும். மேலும் விவரங்கள் உள்ளன.',
    images: ['/April%20fool%20image.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}