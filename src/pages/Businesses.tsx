import { useState } from 'react';
import { BusinessCard } from '@/components/business/BusinessCard';
import { mockBusinesses, categoryLabels } from '@/lib/mockData';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, X } from 'lucide-react';
import { BusinessCategory } from '@/types';

const categories: BusinessCategory[] = ['clinic', 'salon', 'restaurant', 'gym', 'tuition', 'events', 'consultant', 'services'];

export default function Businesses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory | null>(null);

  const filteredBusinesses = mockBusinesses.filter((business) => {
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      business.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      business.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || business.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-16 md:py-20 border-b border-slate-200">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Find & Book Services
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Discover thousands of professionals and businesses. Book appointments or tickets instantly, 24/7.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by name, service, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-base border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-0 shadow-sm hover:border-slate-300 transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-12">
        <div className="container">
          {/* Category Filters */}
          <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-3">
            <div className="flex items-center gap-2 text-slate-600 shrink-0">
              <Filter className="h-5 w-5" />
              <span className="font-semibold">Categories:</span>
            </div>
            <div className="flex gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                  className={`shrink-0 rounded-full font-semibold ${
                    selectedCategory === category
                      ? 'bg-blue-600 hover:bg-blue-700 text-white border-0'
                      : 'border-2 border-slate-300 text-slate-700 hover:border-blue-400 hover:text-blue-600 bg-white'
                  }`}
                >
                  {categoryLabels[category]}
                </Button>
              ))}
            </div>
          </div>

          {/* Active Filters */}
          {(searchQuery || selectedCategory) && (
            <div className="flex items-center gap-3 mb-8 flex-wrap">
              <span className="text-sm font-semibold text-slate-600">Active filters:</span>
              {searchQuery && (
                <Badge className="gap-2 bg-blue-100 text-blue-800 hover:bg-blue-100 px-3 py-1.5 rounded-full">
                  <span className="font-semibold">"{searchQuery}"</span>
                  <button onClick={() => setSearchQuery('')} className="hover:opacity-70">
                    <X className="h-4 w-4" />
                  </button>
                </Badge>
              )}
              {selectedCategory && (
                <Badge className="gap-2 bg-blue-100 text-blue-800 hover:bg-blue-100 px-3 py-1.5 rounded-full">
                  <span className="font-semibold">{categoryLabels[selectedCategory]}</span>
                  <button onClick={() => setSelectedCategory(null)} className="hover:opacity-70">
                    <X className="h-4 w-4" />
                  </button>
                </Badge>
              )}
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-sm font-semibold">
                Clear all
              </Button>
            </div>
          )}

          {/* Results Count */}
          <p className="text-sm font-semibold text-slate-600 mb-8">
            <span className="text-blue-600">{filteredBusinesses.length}</span> {filteredBusinesses.length === 1 ? 'business' : 'businesses'} found
          </p>

          {/* Business Grid */}
          {filteredBusinesses.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBusinesses.map((business) => (
                <BusinessCard key={business.id} business={business} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-slate-50 rounded-2xl border-2 border-slate-200">
              <p className="text-xl font-semibold text-slate-900 mb-4">No services found</p>
              <p className="text-slate-600 mb-6">Try adjusting your filters or search terms</p>
              <Button onClick={clearFilters} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg">
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
