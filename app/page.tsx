import Link from "next/link";
import { ArrowRight, BookOpen, Globe, Shield, TrendingUp } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <BookOpen className="h-12 w-12 text-blue-500" />,
      title: "金融知识科普",
      description: "深入浅出地讲解货币政策、金融市场、央行职能等核心金融知识",
      link: "/education",
    },
    {
      icon: <Globe className="h-12 w-12 text-green-500" />,
      title: "链上央行",
      description: "探索区块链技术在央行数字货币（CBDC）中的创新应用",
      link: "/blockchain",
    },
    {
      icon: <Shield className="h-12 w-12 text-purple-500" />,
      title: "安全透明",
      description: "利用区块链技术确保金融交易的安全性和透明度",
      link: "/blockchain#security",
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-orange-500" />,
      title: "金融创新",
      description: "推动数字金融时代的技术创新与政策研究",
      link: "/education#innovation",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              世界中心银行
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              连接传统金融与区块链技术，构建未来数字金融基础设施
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/education"
                className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center justify-center gap-2"
              >
                了解金融知识
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/blockchain"
                className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition border border-blue-600"
              >
                探索链上央行
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">我们的核心功能</h2>
            <p className="text-xl text-gray-600">为全球用户提供金融教育与技术创新服务</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                href={feature.link}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">150+</div>
              <div className="text-blue-200">国家与地区</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5M+</div>
              <div className="text-blue-200">用户访问</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">200+</div>
              <div className="text-blue-200">知识文章</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">24/7</div>
              <div className="text-blue-200">在线服务</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            开启您的金融学习之旅
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            从基础金融概念到前沿区块链技术，我们为您提供全方位的学习资源
          </p>
          <Link
            href="/education"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-700 transition text-lg"
          >
            立即开始学习
            <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}

