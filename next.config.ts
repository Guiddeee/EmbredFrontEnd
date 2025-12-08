/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/proxy/sensor/:path*', // เมื่อ frontend ยิงมาที่ /api/proxy/...
        destination: 'http://172.20.10.4/api/:path*', // ให้ส่งต่อไปที่ ESP32
      },
      {
        source: '/api/proxy/:path*', // เมื่อ frontend ยิงมาที่ /api/proxy/...
        destination: 'http://172.20.10.2/api/:path*', // ให้ส่งต่อไปที่ ESP32
      },
    ]
  },
};

export default nextConfig;