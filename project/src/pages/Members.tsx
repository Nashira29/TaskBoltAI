import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Filter, Mail, Linkedin, Github, MapPin, Award, Calendar } from 'lucide-react';

const Members: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const members = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'President',
      department: 'Computer Science',
      email: 'sarah.johnson@itft.org',
      joinDate: '2020-01-15',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Leading researcher in AI and machine learning with 15+ years of experience.',
      skills: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
      achievements: ['Best Paper Award 2023', 'AI Excellence Recognition'],
      social: {
        linkedin: '#',
        github: '#',
      },
      location: 'San Francisco, CA',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Vice President',
      department: 'Software Engineering',
      email: 'michael.chen@itft.org',
      joinDate: '2020-03-20',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Full-stack developer and technology evangelist passionate about open source.',
      skills: ['React', 'Node.js', 'Python', 'DevOps'],
      achievements: ['Open Source Contributor Award', 'Tech Leadership Certificate'],
      social: {
        linkedin: '#',
        github: '#',
      },
      location: 'Seattle, WA',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Secretary',
      department: 'Data Science',
      email: 'emily.rodriguez@itft.org',
      joinDate: '2021-06-10',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Data scientist specializing in predictive analytics and business intelligence.',
      skills: ['Python', 'R', 'SQL', 'Tableau'],
      achievements: ['Data Science Innovation Award', 'Analytics Excellence'],
      social: {
        linkedin: '#',
        github: '#',
      },
      location: 'Austin, TX',
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Treasurer',
      department: 'Cybersecurity',
      email: 'david.park@itft.org',
      joinDate: '2021-09-05',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Cybersecurity expert focused on threat detection and security architecture.',
      skills: ['Network Security', 'Penetration Testing', 'Risk Assessment'],
      achievements: ['Cybersecurity Excellence Award', 'CISSP Certification'],
      social: {
        linkedin: '#',
        github: '#',
      },
      location: 'Boston, MA',
    },
    {
      id: 5,
      name: 'Lisa Wang',
      role: 'Member',
      department: 'Web Development',
      email: 'lisa.wang@itft.org',
      joinDate: '2022-01-12',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Frontend specialist creating beautiful and functional user experiences.',
      skills: ['React', 'Vue.js', 'UI/UX Design', 'TypeScript'],
      achievements: ['UI Design Excellence', 'Frontend Innovation Award'],
      social: {
        linkedin: '#',
        github: '#',
      },
      location: 'New York, NY',
    },
    {
      id: 6,
      name: 'James Thompson',
      role: 'Member',
      department: 'Mobile Development',
      email: 'james.thompson@itft.org',
      joinDate: '2022-04-18',
      avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Mobile app developer with expertise in cross-platform development.',
      skills: ['React Native', 'Flutter', 'iOS', 'Android'],
      achievements: ['Mobile Innovation Award', 'App Store Featured Developer'],
      social: {
        linkedin: '#',
        github: '#',
      },
      location: 'Los Angeles, CA',
    },
  ];

  const roles = [
    { value: 'all', label: 'All Roles' },
    { value: 'President', label: 'President' },
    { value: 'Vice President', label: 'Vice President' },
    { value: 'Secretary', label: 'Secretary' },
    { value: 'Treasurer', label: 'Treasurer' },
    { value: 'Member', label: 'Member' },
  ];

  const departments = [
    { value: 'all', label: 'All Departments' },
    { value: 'Computer Science', label: 'Computer Science' },
    { value: 'Software Engineering', label: 'Software Engineering' },
    { value: 'Data Science', label: 'Data Science' },
    { value: 'Cybersecurity', label: 'Cybersecurity' },
    { value: 'Web Development', label: 'Web Development' },
    { value: 'Mobile Development', label: 'Mobile Development' },
  ];

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRole = selectedRole === 'all' || member.role === selectedRole;
    const matchesDepartment = selectedDepartment === 'all' || member.department === selectedDepartment;
    return matchesSearch && matchesRole && matchesDepartment;
  });

  const getRoleColor = (role: string) => {
    const colors = {
      'President': 'bg-purple-100 text-purple-800',
      'Vice President': 'bg-blue-100 text-blue-800',
      'Secretary': 'bg-green-100 text-green-800',
      'Treasurer': 'bg-orange-100 text-orange-800',
      'Member': 'bg-gray-100 text-gray-800',
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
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
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Team</h1>
          <p className="text-xl text-gray-600">
            Meet the talented individuals who make ITFT a thriving technology community.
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
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Role Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Department Filter */}
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-gray-400" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {departments.map((dept) => (
                  <option key={dept.value} value={dept.value}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(member.role)}`}>
                    {member.role}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.department}</p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{member.bio}</p>

                {/* Skills */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {member.skills.slice(0, 3).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                    {member.skills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-50 text-gray-700 text-xs rounded-md">
                        +{member.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-4">
                  <div className="flex items-center text-gray-600 mb-2">
                    <Award className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">Recent Achievement</span>
                  </div>
                  <p className="text-sm text-gray-600">{member.achievements[0]}</p>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="text-sm">{member.email}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">{member.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm">Joined {new Date(member.joinDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                  <a
                    href={member.social.linkedin}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={member.social.github}
                    className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No members found</h3>
            <p className="text-gray-600">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Members;