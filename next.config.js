/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/@:handle", destination: "/u/:handle" }];
  },
};
