/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*', // เมื่อ frontend ยิงมาที่ /api/proxy/...
        destination: 'http://10.27.90.208/api/:path*', // ให้ส่งต่อไปที่ ESP32
      },
    ]
  },
};

export default nextConfig;