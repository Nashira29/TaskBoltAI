import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Search, Filter, Calendar, Download } from 'lucide-react';

const Results: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const results = [
    {
      id: 1,
      title: 'AI Innovation Challenge 2024',
      type: 'competition',
      year: '2024',
      date: '2024-12-15',
      category: 'Artificial Intelligence',
      winners: [
        { position: 1, name: 'Team Alpha', members: 'John Doe, Jane Smith', prize: '$5,000' },
        { position: 2, name: 'Team Beta', members: 'Mike Johnson, Sarah Wilson', prize: '$3,000' },
        { position: 3, name: 'Team Gamma', members: 'Alex Brown, Lisa Davis', prize: '$1,000' },
      ],
      totalParticipants: 45,
    },
    {
      id: 2,
      title: 'Web Development Bootcamp Certification',
      type: 'certification',
      year: '2024',
      date: '2024-11-20',
      category: 'Web Development',
      certified: [
        { name: 'Emily Chen', score: '98%', grade: 'Distinction' },
        { name: 'Robert Martinez', score: '95%', grade: 'Distinction' },
        { name: 'Priya Patel', score: '92%', grade: 'Merit' },
        { name: 'David Kim', score: '89%', grade: 'Merit' },
        { name: 'Sophie Taylor', score: '87%', grade: 'Pass' },
      ],
      totalCertified: 42,
    },
    {
      id: 3,
      title: 'Mobile App Development Contest',
      type: 'competition',
      year: '2024',
      date: '2024-10-05',
      category: 'Mobile Development',
      winners: [
        { position: 1, name: 'InnovateLab', members: 'Chris Anderson, Maya Singh', prize: '$4,000' },
        { position: 2, name: 'CodeCrafters', members: 'Tom Wilson, Anna Lee', prize: '$2,500' },
        { position: 3, name: 'AppBuilders', members: 'Sam Parker, Zoe Campbell', prize: '$1,500' },
      ],
      totalParticipants: 38,
    },
  ];

  const resultTypes = [
    { value: 'all', label: 'All Results' },
    { value: 'competition', label: 'Competitions' },
    { value: 'certification', label: 'Certifications' },
    { value: 'exam', label: 'Exams' },
  ];

  const years = [
    { value: 'all', label: 'All Years' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
  ];

  const filteredResults = results.filter(result => {
    const matchesSearch = result.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || result.type === selectedType;
    const matchesYear = selectedYear === 'all' || result.year === selectedYear;
    return matchesSearch && matchesType && matchesYear;
  });

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1: return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2: return <Medal className="w-5 h-5 text-gray-400" />;
      case 3: return <Award className="w-5 h-5 text-amber-600" />;
      default: return <Award className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPositionBadge = (position: number) => {
    const badges = {
      1: 'bg-yellow-100 text-yellow-800',
      2: 'bg-gray-100 text-gray-800',
      3: 'bg-amber-100 text-amber-800',
    };
    return badges[position] || 'bg-blue-100 text-blue-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Results</h1>
          <p className="text-xl text-gray-600">
            View competition results, certification achievements, and academic performance records.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white p-6 rounded-xl shadow-lg mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search results..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {resultTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Year Filter */}
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {years.map((year) => (
                  <option key={year.value} value={year.value}>
                    {year.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results List */}
        <div className="space-y-8">
          {filteredResults.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{result.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600">
                      <span className="capitalize font-medium">{result.type}</span>
                      <span>•</span>
                      <span>{result.category}</span>
                      <span>•</span>
                      <span>{result.date}</span>
                    </div>
                  </div>
                  <button className="mt-4 lg:mt-0 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download Report</span>
                  </button>
                </div>
              </div>

              <div className="p-6">
                {result.type === 'competition' ? (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-lg font-semibold text-gray-900">Winners</h4>
                      <span className="text-gray-600">{result.totalParticipants} participants</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {result.winners.map((winner, winnerIndex) => (
                        <div
                          key={winnerIndex}
                          className="text-center p-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200"
                        >
                          <div className="flex justify-center mb-3">
                            {getPositionIcon(winner.position)}
                          </div>
                          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${getPositionBadge(winner.position)}`}>
                            {winner.position === 1 ? '1st Place' : winner.position === 2 ? '2nd Place' : '3rd Place'}
                          </div>
                          <h5 className="font-bold text-gray-900 mb-1">{winner.name}</h5>
                          <p className="text-gray-600 text-sm mb-2">{winner.members}</p>
                          <p className="text-green-600 font-semibold">{winner.prize}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-lg font-semibold text-gray-900">Certified Members</h4>
                      <span className="text-gray-600">{result.totalCertified} certified</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Name
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Score
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Grade
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {result.certified.slice(0, 5).map((cert, certIndex) => (
                            <tr key={certIndex} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {cert.name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {cert.score}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  cert.grade === 'Distinction' ? 'bg-green-100 text-green-800' :
                                  cert.grade === 'Merit' ? 'bg-blue-100 text-blue-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {cert.grade}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredResults.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;