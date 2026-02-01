import React, { useState } from "react";
import { mockResources } from "@/services/mockData";
import { Search, Bookmark, ExternalLink } from "lucide-react";

const Resources: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState<string[]>(mockResources.filter(r => r.bookmarked).map(r => r.id));

  const types = ["All", "Article", "Video", "Tool", "Book"];
  const filtered = mockResources.filter(r => 
    (selectedType === "All" || r.type === selectedType) &&
    (r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleBookmark = (id: string) => {
    setBookmarks(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-heading font-bold">Resources</h1>
        <p className="text-base-content/60 mt-1">Curated learning materials and tools</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
          <input type="text" placeholder="Search resources..." className="input input-bordered w-full pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex gap-1 bg-base-200 rounded-lg p-1">
          {types.map((type) => (
            <button key={type} onClick={() => setSelectedType(type)} className={`btn btn-sm ${selectedType === type ? "btn-primary" : "btn-ghost"}`}>{type}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((resource) => (
          <div key={resource.id} className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow">
            <figure><img src={resource.thumbnail} alt={resource.title} className="w-full h-40 object-cover" /></figure>
            <div className="card-body p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="badge badge-primary badge-sm">{resource.type}</span>
                <span className="badge badge-outline badge-sm">{resource.topic}</span>
              </div>
              <h3 className="font-heading font-semibold line-clamp-1">{resource.title}</h3>
              <p className="text-sm text-base-content/60 line-clamp-2">{resource.description}</p>
              <div className="card-actions justify-between mt-3">
                <button onClick={() => toggleBookmark(resource.id)} className={`btn btn-ghost btn-sm ${bookmarks.includes(resource.id) ? "text-primary" : ""}`}>
                  <Bookmark className={`w-4 h-4 ${bookmarks.includes(resource.id) ? "fill-current" : ""}`} />
                </button>
                <a href={resource.url} className="btn btn-primary btn-sm gap-1">Open<ExternalLink className="w-3 h-3" /></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
