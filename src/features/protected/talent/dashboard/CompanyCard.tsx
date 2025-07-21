// components/CompanyCard.tsx
import Link from "next/link";
import { FaAppleAlt } from "react-icons/fa";
import { FiGlobe, FiExternalLink } from "react-icons/fi";
import { AiOutlineUsergroupAdd } from "react-icons/ai";

const CompanyCard: React.FC = () => {
  const companies = [
    {
      name: "Apple Inc.",
      type: "LLC 'Apple'",
      location: "Cupertino, California",
      description: "Apple Inc. is a world-renowned technology company headquartered in Cupertino, California. Founded in 1976, Apple has revolutionized the way people interact with technology through its innovative hardware products like the iPhone, iPad, MacBook.",
      followers: "1.5K",
      color: "bg-gray-800"
    },
    {
      name: "Google LLC",
      type: "Alphabet Subsidiary",
      location: "Mountain View, California",
      description: "Google LLC is an American multinational technology company focusing on search engine technology, online advertising, cloud computing, computer software, quantum computing, e-commerce, and artificial intelligence.",
      followers: "2.3K",
      color: "bg-blue-500"
    },
    {
      name: "Microsoft",
      type: "Public Company",
      location: "Redmond, Washington",
      description: "Microsoft Corporation is an American multinational technology corporation producing computer software, consumer electronics, personal computers, and related services.",
      followers: "1.8K",
      color: "bg-green-600"
    }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 w-[68%]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Top Companies</h2>
        <Link href="/companies" className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
          View all <FiExternalLink className="text-sm" />
        </Link>
      </div>
      
      <div className="space-y-5">
        {companies.map((company, index) => (
          <div key={index} className="p-5 rounded-lg border border-gray-200 hover:border-blue-200 hover:bg-blue-50/50 transition-all">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 ${company.color} flex items-center justify-center rounded-lg shadow-sm`}>
                <FaAppleAlt className="text-white text-xl" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      {company.name}
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">{company.type}</span>
                    </h3>
                    <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                      <FiGlobe className="text-blue-500" />
                      {company.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <AiOutlineUsergroupAdd className="text-gray-500" />
                    <span>{company.followers}</span>
                  </div>
                </div>
                
                <p className="mt-3 text-sm text-gray-700 line-clamp-2">
                  {company.description}
                </p>
                
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">Technology</span>
                    <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full">Fortune 500</span>
                  </div>
                  <Link href={`/company/${company.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all flex items-center gap-2">
                      View Company
                      <FiExternalLink className="text-sm" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyCard;