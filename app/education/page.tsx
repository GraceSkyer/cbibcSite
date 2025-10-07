import { BookOpen, DollarSign, TrendingUp, Users, Globe, Shield } from "lucide-react";

export default function EducationPage() {
  const topics = [
    {
      id: "monetary-policy",
      icon: <DollarSign className="h-8 w-8 text-blue-500" />,
      title: "货币政策",
      description: "货币政策是中央银行调控经济的重要工具，包括利率调整、公开市场操作和存款准备金率等手段。",
      details: [
        "利率政策：通过调整基准利率影响借贷成本",
        "公开市场操作：买卖政府债券调节货币供应",
        "存款准备金率：控制商业银行可贷资金规模",
        "量化宽松：在特殊时期购买资产注入流动性",
      ],
    },
    {
      id: "central-bank",
      icon: <Globe className="h-8 w-8 text-green-500" />,
      title: "央行职能",
      description: "中央银行是国家金融体系的核心，负责制定和执行货币政策，维护金融稳定。",
      details: [
        "发行货币：管理国家货币发行与流通",
        "金融稳定：监管金融市场，防范系统性风险",
        "外汇管理：管理国家外汇储备和汇率政策",
        "最后贷款人：在金融危机时为金融机构提供流动性支持",
      ],
    },
    {
      id: "financial-market",
      icon: <TrendingUp className="h-8 w-8 text-purple-500" />,
      title: "金融市场",
      description: "金融市场是资金融通的场所，包括货币市场、资本市场、外汇市场和衍生品市场。",
      details: [
        "货币市场：短期资金融通，如国库券、商业票据",
        "资本市场：长期资金融通，包括股票和债券市场",
        "外汇市场：不同货币之间的兑换交易",
        "衍生品市场：期货、期权等金融衍生工具交易",
      ],
    },
    {
      id: "cbdc",
      icon: <Shield className="h-8 w-8 text-orange-500" />,
      title: "央行数字货币",
      description: "央行数字货币（CBDC）是由中央银行发行的数字形式法定货币，代表金融科技的未来方向。",
      details: [
        "零售型CBDC：面向公众的数字现金替代品",
        "批发型CBDC：用于金融机构间的大额清算",
        "跨境支付：提升国际支付效率，降低成本",
        "金融普惠：为无银行账户人群提供金融服务",
      ],
    },
    {
      id: "innovation",
      icon: <Users className="h-8 w-8 text-red-500" />,
      title: "金融创新",
      description: "金融科技正在重塑传统金融体系，区块链、人工智能等技术带来新的机遇与挑战。",
      details: [
        "区块链技术：去中心化账本提供透明和安全性",
        "智能合约：自动化执行的数字协议",
        "DeFi：去中心化金融提供开放式金融服务",
        "数字身份：区块链身份认证系统",
      ],
    },
    {
      id: "regulation",
      icon: <BookOpen className="h-8 w-8 text-indigo-500" />,
      title: "金融监管",
      description: "金融监管旨在维护金融稳定、保护消费者权益，确保金融市场公平有序运行。",
      details: [
        "审慎监管：对金融机构资本充足率等指标的要求",
        "行为监管：规范金融机构的业务行为",
        "消费者保护：保障金融消费者的合法权益",
        "反洗钱：防止金融系统被用于非法活动",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">金融知识科普</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              深入了解金融体系的运作机制，掌握现代金融的核心概念
            </p>
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {topics.map((topic) => (
              <div
                key={topic.id}
                id={topic.id}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 bg-gray-50 p-4 rounded-xl">
                    {topic.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                      {topic.title}
                    </h2>
                    <p className="text-gray-600 text-lg mb-6">{topic.description}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {topic.details.map((detail, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg"
                        >
                          <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <p className="text-gray-700">{detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Facts Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">金融小知识</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-blue-800 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">通货膨胀</h3>
              <p className="text-blue-100">
                指货币购买力下降，物价普遍上涨的经济现象。央行通过货币政策控制通胀率在合理范围内。
              </p>
            </div>
            <div className="bg-blue-800 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">汇率机制</h3>
              <p className="text-blue-100">
                汇率是两种货币之间的兑换比率，受供求关系、经济基本面、政策因素等多重因素影响。
              </p>
            </div>
            <div className="bg-blue-800 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">金融稳定</h3>
              <p className="text-blue-100">
                金融系统能够有效配置资源、抵御冲击并持续提供金融服务的状态，是经济稳定的基础。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

