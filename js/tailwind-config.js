// Konfigurasi Tailwind (dimuat SETELAH script Tailwind CDN)

tailwind.config = {
    theme: { extend: {
        fontFamily: { sans: ['Inter','Segoe UI','sans-serif'], mono: ['JetBrains Mono','monospace'] },
        colors: {
            indigo: { 50:'#fff8e1',100:'#ffecb3',200:'#ffe082',300:'#ffd54f',400:'#ffc83d',500:'#ffb300',600:'#e6a100',700:'#b8860b',800:'#3a1018',900:'#260b12',950:'#14060a' },
            violet: { 300:'#fca5a5',400:'#f87171',500:'#ef4444',600:'#dc2626',700:'#b91c1c' },
            slate:  { 50:'#fdf6f0',100:'#f3e3d9',200:'#e0c8bb',300:'#c9a99a',400:'#a98a7d',500:'#7f6258',600:'#58403a',700:'#3a2523',800:'#26130f',900:'#1a0a0e',950:'#0e0407' }
        } } }
}
