/** @type {import('next').NextConfig} */
const nextConfig = {
  // Разрешить изображения с внешних источников (для превью)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'replicate.delivery',
      },
      {
        protocol: 'https',
        hostname: '*.cloudinary.com',
      },
    ],
  },

  // Экспериментальные фичи
  experimental: {
    // Server Actions включены по умолчанию в Next.js 14
  },

  // Переменные окружения для клиента
  env: {
    NEXT_PUBLIC_APP_NAME: 'Memoria',
  },
};

export default nextConfig;
