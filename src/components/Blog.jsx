import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Search, Tag } from 'lucide-react';
import Interiors1 from '../assets/Interiors1.png';
import Interiors2 from '../assets/Interiors2.png';
import Kitchen from '../assets/Kitchen.png';
import Bedroom from '../assets/Bedroom.png';
import Livingroom from '../assets/Livingroom.png';
import Diningroom from '../assets/Diningroom.png';

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Design Tips', 'Trends', 'Kitchen', 'Bedroom', 'Living Room', 'Inspiration'];

  const blogPosts = [
    {
      id: 1,
      title: "10 Modern Kitchen Design Trends for 2024",
      excerpt: "Discover the latest kitchen design trends that are transforming homes. From smart storage solutions to minimalist aesthetics, explore what's hot in kitchen interiors.",
      image: Kitchen,
      category: "Kitchen",
      author: "Avinya Design Team",
      date: "December 10, 2024",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Creating a Cozy Bedroom Sanctuary",
      excerpt: "Transform your bedroom into a peaceful retreat with our expert tips on color schemes, lighting, and furniture placement that promote relaxation and comfort.",
      image: Bedroom,
      category: "Bedroom",
      author: "Priya Sharma",
      date: "December 8, 2024",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Maximizing Space in Small Living Rooms",
      excerpt: "Learn clever design tricks and furniture choices that make small living rooms feel spacious and inviting without compromising on style or functionality.",
      image: Livingroom,
      category: "Living Room",
      author: "Rajesh Kumar",
      date: "December 5, 2024",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Dining Room Design: Blend Style with Function",
      excerpt: "Explore how to create a dining space that's perfect for both everyday meals and special gatherings, with the right balance of elegance and practicality.",
      image: Diningroom,
      category: "Design Tips",
      author: "Avinya Design Team",
      date: "December 3, 2024",
      readTime: "5 min read"
    },
    {
      id: 5,
      title: "Sustainable Interior Design: Eco-Friendly Choices",
      excerpt: "Discover how to make environmentally conscious decisions in your interior design projects, from materials to energy-efficient solutions.",
      image: Interiors1,
      category: "Trends",
      author: "Meera Patel",
      date: "November 28, 2024",
      readTime: "7 min read"
    },
    {
      id: 6,
      title: "Color Psychology in Home Interiors",
      excerpt: "Understanding how colors affect mood and atmosphere can help you create the perfect ambiance in every room of your home.",
      image: Interiors2,
      category: "Inspiration",
      author: "Arun Reddy",
      date: "November 25, 2024",
      readTime: "4 min read"
    },
    {
      id: 7,
      title: "Smart Storage Solutions for Modern Homes",
      excerpt: "Innovative storage ideas that keep your home organized while maintaining a clean, contemporary aesthetic throughout your living spaces.",
      image: Interiors1,
      category: "Design Tips",
      author: "Avinya Design Team",
      date: "November 20, 2024",
      readTime: "5 min read"
    },
    {
      id: 8,
      title: "Luxury Kitchen Features Worth the Investment",
      excerpt: "From premium appliances to custom cabinetry, discover which high-end kitchen features deliver the best value and transform your cooking experience.",
      image: Kitchen,
      category: "Kitchen",
      author: "Sneha Iyer",
      date: "November 15, 2024",
      readTime: "6 min read"
    },
    {
      id: 9,
      title: "The Art of Mixing Traditional and Modern Design",
      excerpt: "Learn how to seamlessly blend classic elements with contemporary style to create timeless interiors that reflect your unique personality.",
      image: Livingroom,
      category: "Inspiration",
      author: "Vikram Singh",
      date: "November 10, 2024",
      readTime: "5 min read"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const [hoveredPost, setHoveredPost] = useState(null);

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-50/70 to-yellow-50 z-10" />
        <img 
          src={Interiors1} 
          alt="Our Blogs" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-widest text-gray-800 mb-4 uppercase">
            Our Blogs
          </h1>
          <div className="w-24 h-1 bg-[#D29632] mx-auto"></div>
          <p className="text-gray-700 text-lg mt-6 max-w-2xl mx-auto">
            Insights, inspiration, and expert advice on interior design
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-8 md:px-16 lg:px-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Search and Filter Section */}
          <div className="mb-12">
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border-2 border-gray-300 rounded-lg pl-12 pr-4 py-3 text-gray-800 placeholder-gray-400 focus:border-[#64A064] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-[#64A064] text-white shadow-lg shadow-[#64A064]/50'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-gray-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Post */}
          {selectedCategory === 'All' && searchQuery === '' && (
            <div className="mb-16">
              <h2 className="text-3xl font-semibold text-gray-800 mb-8 tracking-wide">
                Featured Article
              </h2>
              <div 
                className="grid md:grid-cols-2 gap-8 bg-gradient-to-br from-[#64A064]/10 to-[#D29632]/10 rounded-2xl overflow-hidden border-2 border-[#64A064]/30 hover:border-[#64A064] transition-all duration-300 cursor-pointer group"
                onMouseEnter={() => setHoveredPost('featured')}
                onMouseLeave={() => setHoveredPost(null)}
              >
                <div className="relative h-[300px] md:h-auto overflow-hidden">
                  <img 
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      hoveredPost === 'featured' ? 'scale-110' : 'scale-100'
                    }`}
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-[#D29632] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {blogPosts[0].category}
                    </span>
                    <span className="text-gray-600 text-sm">{blogPosts[0].readTime}</span>
                  </div>
                  <h3 className="text-3xl font-semibold text-gray-800 mb-4 group-hover:text-[#64A064] transition-colors">
                    {blogPosts[0].title}
                  </h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{blogPosts[0].author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{blogPosts[0].date}</span>
                      </div>
                    </div>
                    <button className="flex items-center gap-2 text-[#64A064] font-semibold group-hover:gap-4 transition-all">
                      Read More
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Blog Grid */}
          <div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-8 tracking-wide">
              {selectedCategory === 'All' ? 'Latest Articles' : `${selectedCategory} Articles`}
            </h2>
            
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">No articles found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-gradient-to-br from-white via-[#64A064]/5 to-transparent rounded-xl overflow-hidden border-2 border-gray-300 hover:border-[#64A064] transition-all duration-300 group cursor-pointer"
                    onMouseEnter={() => setHoveredPost(post.id)}
                    onMouseLeave={() => setHoveredPost(null)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={post.image}
                        alt={post.title}
                        className={`w-full h-full object-cover transition-transform duration-700 ${
                          hoveredPost === post.id ? 'scale-110' : 'scale-100'
                        }`}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#D29632] text-white px-3 py-1 rounded-full text-xs font-semibold">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3 text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-[#64A064] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-300">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <User className="w-3 h-3" />
                          <span>{post.author}</span>
                        </div>
                        <button className="flex items-center gap-2 text-[#64A064] text-sm font-semibold group-hover:gap-3 transition-all">
                          Read
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>


          {/* Topics Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Popular Topics
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-[#64A064] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Modular Kitchen
              </span>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-[#64A064] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Wardrobe Design
              </span>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-[#64A064] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Interior Trends
              </span>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-[#64A064] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Space Planning
              </span>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-[#64A064] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Custom Furniture
              </span>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-[#64A064] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Color Schemes
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blogs;