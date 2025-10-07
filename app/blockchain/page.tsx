import { Shield, Zap, Globe2, Lock, Network, Database } from "lucide-react";

export default function BlockchainPage() {
  const features = [
    {
      icon: <Shield className="h-10 w-10 text-blue-500" />,
      title: "安全可靠",
      description: "采用加密算法和分布式账本技术，确保交易的安全性和不可篡改性。",
    },
    {
      icon: <Zap className="h-10 w-10 text-yellow-500" />,
      title: "高效快捷",
      description: "实时清算结算，大幅提升跨境支付和资金转移的效率。",
    },
    {
      icon: <Globe2 className="h-10 w-10 text-green-500" />,
      title: "全球互通",
      description: "打破地域限制，实现全球范围内的无缝金融服务。",
    },
    {
      icon: <Lock className="h-10 w-10 text-purple-500" />,
      title: "隐私保护",
      description: "采用零知识证明等技术，在保证合规的同时保护用户隐私。",
    },
  ];

  const cbdcBenefits = [
    {
      title: "货币政策传导",
      description: "提升货币政策传导效率，央行可以更精准地调控经济。",
      icon: "📊",
    },
    {
      title: "金融普惠",
      description: "降低金融服务门槛，让更多人享受便捷的金融服务。",
      icon: "🌍",
    },
    {
      title: "反洗钱合规",
      description: "区块链的透明性有助于追踪资金流向，打击非法金融活动。",
      icon: "🛡️",
    },
    {
      title: "降低成本",
      description: "减少中间环节，大幅降低金融交易和跨境支付成本。",
      icon: "💰",
    },
  ];

  const techStack = [
    {
      name: "区块链底层",
      items: ["分布式账本", "共识机制", "智能合约", "加密算法"],
    },
    {
      name: "隐私技术",
      items: ["零知识证明", "同态加密", "安全多方计算", "环签名"],
    },
    {
      name: "扩展性方案",
      items: ["分片技术", "Layer 2", "跨链协议", "状态通道"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Network className="h-20 w-20" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">链上央行</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              利用区块链技术构建透明、高效、安全的新一代央行数字货币基础设施
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            核心优势
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CBDC Benefits Section */}
      <section id="security" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              央行数字货币的优势
            </h2>
            <p className="text-xl text-gray-600">
              CBDC 将为金融体系带来革命性的变革
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {cbdcBenefits.map((benefit, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100"
              >
                <div className="text-4xl">{benefit.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Database className="h-16 w-16 mx-auto mb-4 text-blue-400" />
            <h2 className="text-3xl font-bold mb-4">技术架构</h2>
            <p className="text-xl text-gray-300">
              采用前沿区块链技术，构建安全高效的金融基础设施
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {techStack.map((stack, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-blue-400">
                  {stack.name}
                </h3>
                <ul className="space-y-3">
                  {stack.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">链上交易演示</h2>
            <p className="text-xl mb-8 text-blue-100">
              体验区块链技术驱动的央行数字货币交易
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 max-w-3xl mx-auto">
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center p-4 bg-white/10 rounded-lg">
                  <span>交易哈希</span>
                  <span className="font-mono text-sm">0x7d8f...9a2c</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/10 rounded-lg">
                  <span>区块高度</span>
                  <span className="font-mono">1,234,567</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/10 rounded-lg">
                  <span>交易状态</span>
                  <span className="text-green-400 font-semibold">✓ 已确认</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/10 rounded-lg">
                  <span>Gas 费用</span>
                  <span>0.00021 CBDC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Vision Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">未来愿景</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            我们致力于构建一个开放、透明、高效的全球金融基础设施。
            通过区块链技术，让金融服务更加普惠，让跨境支付更加便捷，
            让金融监管更加有效。链上央行将成为连接传统金融与数字经济的重要桥梁，
            推动全球金融体系向更加现代化、数字化的方向发展。
          </p>
        </div>
      </section>
    </div>
  );
}

