import { Landmark, Mail, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const friendLinks = [
    { name: "国际货币基金组织", url: "https://www.imf.org" },
    { name: "世界银行", url: "https://www.worldbank.org" },
    { name: "国际清算银行", url: "https://www.bis.org" },
    { name: "以太坊基金会", url: "https://ethereum.org" },
    { name: "区块链技术研究", url: "#" },
    { name: "数字货币研究所", url: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Landmark className="h-6 w-6 text-blue-400" />
              <h3 className="text-xl font-bold text-white">世界中心银行</h3>
            </div>
            <p className="text-sm leading-relaxed">
              致力于金融知识普及和区块链技术在央行领域的创新应用，构建透明、高效、可信的金融基础设施。
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">联系方式</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>contact@cbibc.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>全球数字金融中心</span>
              </div>
            </div>
          </div>

          {/* Friend Links Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">友情链接</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {friendLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.url}
                  className="hover:text-blue-400 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} 世界中心银行. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
}

