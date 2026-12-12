export const metadata = {
  title: "Paisa Vasool - Shop & Earn",
  description: "Shop & Earn Scratch Card Win",
  manifest: "/manifest.json",
  themeColor: "#0B3D2E",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icon-192.png" />
        <meta name="theme-color" content="#0B3D2E" /><meta name="cuelinks-verification" content="VERIFY-CL-OTKNYL4X" />
<script type='text/javascript'>
      var cId = '342099';

      (function(d, t) {
        var s = document.createElement('script');
        s.type = 'text/javascript';
        s.async = true;
        s.src = (document.location.protocol == 'https:' ? 'https://cdn0.cuelinks.com/js/' : 'http://cdn0.cuelinks.com/js/')  + 'cuelinksv2.js';
        document.getElementsByTagName('body')[0].appendChild(s);
      }());
</script>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Paisa Vasool" />
      </head>
      <body style={{margin:0}}>{children}</body>
    </html>
  );
}