#!/usr/bin/env python3
# Regenerate the booth QR code if your deployed URL is different.
# Usage: python3 make-qr.py https://your-actual-form-url.vercel.app
import sys, qrcode
url = sys.argv[1] if len(sys.argv) > 1 else "https://wcd-archidex-form.vercel.app"
qrcode.make(url, box_size=12, border=3).save("qr-booth-form.png")
print("Saved qr-booth-form.png for", url)
