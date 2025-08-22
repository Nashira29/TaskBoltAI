import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Search, Filter, Calendar, Bell, Pin, AlertCircle, Info, CheckCircle } from 'lucide-react';

const Announcements: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');

  const announcements = [
    {
      id: 1,
      title: 'Annual Tech Conference 2025 - Call for Speakers',
      content: 'We are now accepting speaker proposals for our annual tech conference. Submit your proposals by February 28, 2025. Topics include AI, Cloud Computing, Cybersecurity, and Web Development.',
      category: 'event',
      priority: 'high',
      date: '2025-01-15',
      author: 'Dr. Sarah Johnson',
      pinned: true,
      tags: ['conference', 'speakers', 'deadline'],
    },
    {
      id: 2,
      title: 'New Certification Program Launch',
      content: 'Introducing our new Cloud Computing Certification Program starting March 1st. This comprehensive 8-week program covers AWS, Azure, and Google Cloud platforms.',
      category: 'education',
      priority: 'medium',
      date: '2025-01-12',
      author: 'Michael Chen',
      pinned: true,
      tags: ['certification', 'cloud', 'aws', 'azure'],
    },
    {
      id: 3,
      title: 'Weekly Tech Talk - AI in Healthcare',
      content: 'Join us for our weekly tech talk on "AI Applications in Healthcare" this Friday at 3 PM PST. Our guest speaker will be Dr. Emily Rodriguez from Stanford Medical.',
      category: 'meeting',
      priority: 'medium',
      date: '2025-01-10',
      author: 'Lisa Wang',
      pinned: false,
      tags: ['tech-talk', 'ai', 'healthcare'],
    },
    {
      id: 4,
      title: 'System Maintenance Schedule',
      content: 'Our learning management system will undergo scheduled maintenance on January 20th from 2-4 AM PST. All online services will be temporarily unavailable during this period.',
      category: 'system',
      priority: 'low',
      date: '2025-01-08',
      author: 'David Park',
      pinned: false,
      tags: ['maintenance', 'system', 'downtime'],
    },
    {
      id: 5,
      title: 'Scholarship Applications Now Open',
      content: 'We are pleased to announce that scholarship applications for the Spring 2025 semester are now open. Applications must be submitted by February 15th.',
      category: 'general',
      priority: 'high',
      date: '2025-01-05',
      author: 'Emily Rodriguez',
      pinned: false,
      tags: ['scholarship', 'application', 'deadline'],
    },
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'event', label: 'Events' },
    { value: 'education', label: 'Education' },
    { value: 'meeting', label: 'Meetings' },
    { value: 'system', label: 'System' },
    { value: 'general', label: 'General' },
  ];

  const priorities = [
    { value: 'all', label: 'All Priorities' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' },
  ];

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || announcement.category === selectedCategory;
    const matchesPriority = selectedPriority === 'all' || announcement.priority === selectedPriority;
    return matchesSearch && matchesCategory && matchesPriority;
  });

  // Sort by pinned first, then by date
  const sortedAnnouncements = filteredAnnouncements.sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="w-4 h-4" />;
      case 'medium': return <Info className="w-4 h-4" />;
      case 'low': return <CheckCircle className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'event': 'bg-blue-100 text-blue-800',
      'education': 'bg-purple-100 text-purple-800',
      'meeting': 'bg-green-100 text-green-800',
      'system': 'bg-orange-100 text-orange-800',
      'general': 'bg-gray-100 text-gray-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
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
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Announcements</h1>
          <p className="text-xl text-gray-600">
            Stay updated with the latest news, events, and important information from ITFT.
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
                placeholder="Search announcements..."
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

            {/* Priority Filter */}
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-gray-400" />
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {priorities.map((priority) => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Announcements List */}
        <div className="space-y-6">
          {sortedAnnouncements.map((announcement, index) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ${
                announcement.pinned ? 'ring-2 ring-blue-200 bg-blue-50' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {announcement.pinned && (
                        <Pin className="w-5 h-5 text-blue-600" />
                      )}
                      <h3 className="text-xl font-bold text-gray-900">{announcement.title}</h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(announcement.category)}`}>
                        {announcement.category}
                      </span>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(announcement.priority)}`}>
                        {getPriorityIcon(announcement.priority)}
                        <span className="ml-1 capitalize">{announcement.priority}</span>
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(announcement.date).toLocaleDateString()}
                      </div>
                      <div className="text-gray-500 text-sm">
                        By {announcement.author}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-4">
                  {announcement.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {announcement.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-md"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {sortedAnnouncements.length === 0 && (
          <div className="text-center py-12">
            <Megaphone className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No announcements found</h3>
            <p className="text-gray-600">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;