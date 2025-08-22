import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Star, Calendar, Users, Search, Filter } from 'lucide-react';

const Achievements: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const achievements = [
    {
      id: 1,
      title: 'AI Innovation Excellence Award',
      category: 'recognition',
      year: '2024',
      date: '2024-12-10',
      recipient: 'Dr. Sarah Johnson',
      organization: 'National Tech Institute',
      description: 'Awarded for outstanding contributions to artificial intelligence research and development, specifically for breakthrough work in machine learning algorithms.',
      type: 'individual',
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'national',
    },
    {
      id: 2,
      title: 'Best Student Project - Mobile App Development',
      category: 'competition',
      year: '2024',
      date: '2024-11-15',
      recipient: 'Team InnovateLab',
      organization: 'Regional Tech Competition',
      description: 'First place winner for developing an innovative mobile application that addresses environmental sustainability challenges.',
      type: 'team',
      image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'regional',
      teamMembers: ['Chris Anderson', 'Maya Singh', 'Alex Thompson'],
    },
    {
      id: 3,
      title: 'Outstanding Community Service',
      category: 'service',
      year: '2024',
      date: '2024-10-20',
      recipient: 'Emily Rodriguez',
      organization: 'ITFT Board',
      description: 'Recognized for exceptional dedication to community outreach and organizing free coding workshops for underserved communities.',
      type: 'individual',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'local',
    },
    {
      id: 4,
      title: 'Cybersecurity Challenge Champions',
      category: 'competition',
      year: '2024',
      date: '2024-09-05',
      recipient: 'Team CyberGuards',
      organization: 'International Cybersecurity League',
      description: 'Winners of the annual cybersecurity challenge, demonstrating exceptional skills in threat detection and network security.',
      type: 'team',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'international',
      teamMembers: ['David Park', 'Lisa Wang', 'James Thompson', 'Sophie Chen'],
    },
    {
      id: 5,
      title: 'Research Publication Award',
      category: 'academic',
      year: '2024',
      date: '2024-08-12',
      recipient: 'Michael Chen',
      organization: 'Journal of Advanced Computing',
      description: 'Published groundbreaking research on cloud computing optimization techniques, cited over 100 times in the first year.',
      type: 'individual',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'international',
    },
    {
      id: 6,
      title: 'Best Teaching Excellence',
      category: 'recognition',
      year: '2024',
      date: '2024-07-25',
      recipient: 'ITFT Education Team',
      organization: 'Educational Technology Association',
      description: 'Recognized for innovative teaching methods and outstanding student success rates in technology education programs.',
      type: 'team',
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'national',
      teamMembers: ['Dr. Sarah Johnson', 'Michael Chen', 'Emily Rodriguez'],
    },
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'recognition', label: 'Recognition' },
    { value: 'competition', label: 'Competition' },
    { value: 'service', label: 'Service' },
    { value: 'academic', label: 'Academic' },
  ];

  const years = [
    { value: 'all', label: 'All Years' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
  ];

  const filteredAchievements = achievements.filter(achievement => {
    const matchesSearch = achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         achievement.recipient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         achievement.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || achievement.category === selectedCategory;
    const matchesYear = selectedYear === 'all' || achievement.year === selectedYear;
    return matchesSearch && matchesCategory && matchesYear;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'recognition': return <Award className="w-6 h-6" />;
      case 'competition': return <Trophy className="w-6 h-6" />;
      case 'service': return <Star className="w-6 h-6" />;
      case 'academic': return <Medal className="w-6 h-6" />;
      default: return <Award className="w-6 h-6" />;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'recognition': 'bg-yellow-100 text-yellow-800',
      'competition': 'bg-blue-100 text-blue-800',
      'service': 'bg-green-100 text-green-800',
      'academic': 'bg-purple-100 text-purple-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getLevelColor = (level: string) => {
    const colors = {
      'international': 'bg-red-100 text-red-800',
      'national': 'bg-blue-100 text-blue-800',
      'regional': 'bg-green-100 text-green-800',
      'local': 'bg-gray-100 text-gray-800',
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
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
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Achievements</h1>
          <p className="text-xl text-gray-600">
            Celebrating the outstanding accomplishments and recognition earned by our ITFT community.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { label: 'Total Achievements', value: '75+', icon: Trophy, color: 'text-yellow-600' },
            { label: 'Awards Won', value: '32', icon: Award, color: 'text-blue-600' },
            { label: 'Team Victories', value: '18', icon: Users, color: 'text-green-600' },
            { label: 'Recognition Level', value: 'International', icon: Star, color: 'text-purple-600' },
          ].map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-6 rounded-xl shadow-lg mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search achievements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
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

        {/* Achievements List */}
        <div className="space-y-8">
          {filteredAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                
                <div className="md:w-2/3 p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(achievement.category)}`}>
                      {getCategoryIcon(achievement.category)}
                      <span className="ml-2 capitalize">{achievement.category}</span>
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getLevelColor(achievement.level)}`}>
                      {achievement.level}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {new Date(achievement.date).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{achievement.title}</h3>
                  
                  <div className="mb-4">
                    <div className="flex items-center text-gray-600 mb-2">
                      {achievement.type === 'team' ? <Users className="w-4 h-4 mr-2" /> : <Star className="w-4 h-4 mr-2" />}
                      <span className="font-medium">{achievement.recipient}</span>
                    </div>
                    <p className="text-gray-600 text-sm">Awarded by {achievement.organization}</p>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-4">
                    {achievement.description}
                  </p>

                  {achievement.teamMembers && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Team Members:</h4>
                      <div className="flex flex-wrap gap-2">
                        {achievement.teamMembers.map((member, memberIndex) => (
                          <span
                            key={memberIndex}
                            className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                          >
                            {member}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-500">
                      {achievement.year} Achievement
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                      View Certificate
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredAchievements.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No achievements found</h3>
            <p className="text-gray-600">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Achievements;