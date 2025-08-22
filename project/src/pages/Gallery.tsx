import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Search, Filter, X, Play, Download, Eye } from 'lucide-react';

const Gallery: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [showLightbox, setShowLightbox] = useState(false);

  const mediaItems = [
    {
      id: 1,
      title: 'AI Workshop 2024',
      type: 'image',
      category: 'workshops',
      url: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      thumbnail: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-12-15',
      description: 'Participants engaged in hands-on AI and machine learning activities.',
      tags: ['AI', 'workshop', 'technology'],
    },
    {
      id: 2,
      title: 'Tech Conference Keynote',
      type: 'video',
      category: 'conferences',
      url: '#',
      thumbnail: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-11-20',
      description: 'Opening keynote from our annual technology conference.',
      tags: ['conference', 'keynote', 'presentation'],
      duration: '45:30',
    },
    {
      id: 3,
      title: 'Team Building Event',
      type: 'image',
      category: 'events',
      url: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      thumbnail: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-10-05',
      description: 'Annual team building activities and networking event.',
      tags: ['team', 'networking', 'event'],
    },
    {
      id: 4,
      title: 'Cloud Computing Lab',
      type: 'image',
      category: 'workshops',
      url: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
      thumbnail: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-09-12',
      description: 'Students working on cloud computing infrastructure projects.',
      tags: ['cloud', 'aws', 'infrastructure'],
    },
    {
      id: 5,
      title: 'Cybersecurity Panel',
      type: 'video',
      category: 'conferences',
      url: '#',
      thumbnail: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-08-18',
      description: 'Expert panel discussion on cybersecurity trends and best practices.',
      tags: ['cybersecurity', 'panel', 'discussion'],
      duration: '1:15:22',
    },
    {
      id: 6,
      title: 'Mobile App Showcase',
      type: 'image',
      category: 'achievements',
      url: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
      thumbnail: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-07-25',
      description: 'Student projects showcasing innovative mobile applications.',
      tags: ['mobile', 'apps', 'showcase'],
    },
    {
      id: 7,
      title: 'Web Development Bootcamp',
      type: 'image',
      category: 'workshops',
      url: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      thumbnail: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-06-30',
      description: 'Intensive web development training session.',
      tags: ['web', 'development', 'bootcamp'],
    },
    {
      id: 8,
      title: 'Award Ceremony 2024',
      type: 'video',
      category: 'achievements',
      url: '#',
      thumbnail: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2024-05-15',
      description: 'Annual awards ceremony celebrating member achievements.',
      tags: ['awards', 'ceremony', 'celebration'],
      duration: '32:45',
    },
  ];

  const categories = [
    { value: 'all', label: 'All Media' },
    { value: 'workshops', label: 'Workshops' },
    { value: 'conferences', label: 'Conferences' },
    { value: 'events', label: 'Events' },
    { value: 'achievements', label: 'Achievements' },
  ];

  const filteredMedia = mediaItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const openLightbox = (media) => {
    setSelectedMedia(media);
    setShowLightbox(true);
  };

  const closeLightbox = () => {
    setSelectedMedia(null);
    setShowLightbox(false);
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
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Media Gallery</h1>
          <p className="text-xl text-gray-600">
            Explore our collection of photos and videos from events, workshops, and achievements.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white p-6 rounded-xl shadow-lg mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search media..."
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
          </div>
        </motion.div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMedia.map((media, index) => (
            <motion.div
              key={media.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => openLightbox(media)}
            >
              <div className="relative">
                <img
                  src={media.thumbnail}
                  alt={media.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  {media.type === 'video' ? (
                    <Play className="w-12 h-12 text-white opacity-0 hover:opacity-100 transition-opacity" />
                  ) : (
                    <Eye className="w-12 h-12 text-white opacity-0 hover:opacity-100 transition-opacity" />
                  )}
                </div>
                {media.type === 'video' && (
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {media.duration}
                  </div>
                )}
                <div className="absolute top-2 left-2">
                  <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm capitalize">
                    {media.category}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{media.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{media.description}</p>
                
                <div className="flex items-center justify-between text-gray-500 text-sm">
                  <span>{new Date(media.date).toLocaleDateString()}</span>
                  <span className="capitalize">{media.type}</span>
                </div>

                <div className="flex flex-wrap gap-1 mt-3">
                  {media.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredMedia.length === 0 && (
          <div className="text-center py-12">
            <Image className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No media found</h3>
            <p className="text-gray-600">Try adjusting your search criteria.</p>
          </div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {showLightbox && selectedMedia && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white rounded-xl max-w-4xl max-h-full overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  {selectedMedia.type === 'image' ? (
                    <img
                      src={selectedMedia.url}
                      alt={selectedMedia.title}
                      className="w-full h-auto max-h-[70vh] object-contain"
                    />
                  ) : (
                    <div className="w-full h-96 bg-gray-900 flex items-center justify-center">
                      <Play className="w-20 h-20 text-white" />
                      <span className="text-white ml-4">Video Player Placeholder</span>
                    </div>
                  )}
                  <button
                    onClick={closeLightbox}
                    className="absolute top-4 right-4 bg-white bg-opacity-75 hover:bg-opacity-100 rounded-full p-2 transition-all"
                  >
                    <X className="w-6 h-6 text-gray-800" />
                  </button>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedMedia.title}</h3>
                  <p className="text-gray-600 mb-4">{selectedMedia.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {selectedMedia.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Gallery;