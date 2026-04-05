import { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import KnowledgeBaseCard from './components/KnowledgeBaseCard';
import CreateNewModal from './components/CreateNewModal';
import { Plus, Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronDown, Loader2, AlertCircle, Database } from 'lucide-react';
import { githubService } from './services/api';

interface KBItem {
  name: string;
  full_name: string;
  url: string;
  language: string | null;
  description?: string;
  createdOn?: string;
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Knowledge Base');
  const [items, setItems] = useState<KBItem[]>([]);
  
  const addKB = (newItem: KBItem) => {
    setItems(prev => [newItem, ...prev]);
  };
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    const loadRepos = async () => {
      try {
        setLoading(true);
        const repos = await githubService.getRepos();
        // Transform repos to match KBItem interface if needed
        const formattedRepos = repos.map((r: any) => ({
          name: r.name,
          full_name: r.full_name,
          url: r.url,
          language: r.language,
          description: r.description || "No description provided for this repository.",
          createdOn: new Date().toLocaleDateString('en-GB'), // Placeholder as backend didn't return created_at
        }));
        setItems(formattedRepos);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch repos:", err);
        setError("Could not connect to the backend server. Please ensure the FastAPI server is running on port 8000.");
      } finally {
        setLoading(false);
      }
    };

    if (activeTab === 'Knowledge Base') {
      loadRepos();
    } else {
      setLoading(false);
      setItems([]);
    }
  }, [activeTab]);

  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [items, searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / rowsPerPage) || 1;
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredItems.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredItems, currentPage, rowsPerPage]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handlePrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const handleFirstPage = () => setCurrentPage(1);
  const handleLastPage = () => setCurrentPage(totalPages);

  return (
    <div className="flex flex-col h-screen min-w-[1024px] font-sans">
      <Topbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="flex-1 overflow-y-auto bg-[#F9FAFB] flex flex-col">
          <div className="p-10 flex-1">
            <header className="flex justify-between items-center mb-8">
              <h1 className="text-2xl font-bold text-slate-800">{activeTab}</h1>
              {activeTab === 'Knowledge Base' && (
                <div className="flex items-center space-x-3 text-sm">
                  <div className="relative group min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <input 
                      type="text" 
                      placeholder="Search..." 
                      value={searchQuery}
                      onChange={handleSearch}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                    />
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl flex items-center space-x-2 font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all whitespace-nowrap"
                  >
                    <Plus className="w-5 h-5 stroke-[3px]" />
                    <span>Create New</span>
                  </button>
                </div>
              )}
            </header>

            {loading ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <p className="text-slate-500 font-medium">Loading {activeTab}...</p>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="text-lg font-bold text-red-800 mb-2">Connection Error</h3>
                <p className="text-red-600 max-w-md">{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-xl font-semibold transition-all shadow-lg shadow-red-200"
                >
                  Retry Connection
                </button>
              </div>
            ) : activeTab === 'Knowledge Base' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedItems.map((item, idx) => (
                  <KnowledgeBaseCard 
                    key={idx} 
                    title={item.name} 
                    description={item.description || "Github Repository"} 
                    createdOn={item.createdOn || "N/A"} 
                  />
                ))}
                {paginatedItems.length === 0 && (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-slate-400 text-lg">No items found matching "{searchQuery}"</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <Database className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{activeTab} Page</h3>
                <p className="text-slate-500 max-w-sm">This is a placeholder for the {activeTab} section. The assignment focused on the 'Knowledge Base' UI.</p>
              </div>
            )}
          </div>

          {activeTab === 'Knowledge Base' && filteredItems.length > 0 && (
            <footer className="footer-pagination flex items-center justify-between px-10 py-6 border-t border-slate-200 bg-white/50 backdrop-blur-sm mt-auto shadow-sm shrink-0">
              <div className="text-sm font-semibold text-slate-700 whitespace-nowrap">{filteredItems.length} rows</div>
              
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">Rows per page</span>
                  <div className="relative">
                    <select 
                      value={rowsPerPage} 
                      onChange={(e) => {
                        setRowsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="appearance-none bg-white border border-slate-200 pl-3 pr-8 py-1.5 rounded-lg text-xs font-bold text-slate-700 cursor-pointer hover:border-primary/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {[10, 20, 50].map(val => <option key={val} value={val}>{val}</option>)}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">page {currentPage} of {totalPages}</span>
                  <div className="flex items-center space-x-1.5">
                    <button 
                      onClick={handleFirstPage}
                      disabled={currentPage === 1}
                      className="p-1 px-1.5 text-slate-400 bg-slate-50 border border-slate-200 rounded-md hover:bg-white hover:text-slate-600 transition-all shadow-sm active:scale-95 disabled:opacity-30 disabled:hover:bg-slate-50 disabled:cursor-not-allowed"
                    >
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={handlePrevPage}
                      disabled={currentPage === 1}
                      className="p-1 px-1.5 text-slate-400 bg-slate-50 border border-slate-200 rounded-md hover:bg-white hover:text-slate-600 transition-all shadow-sm active:scale-95 disabled:opacity-30 disabled:hover:bg-slate-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={handleNextPage}
                      disabled={currentPage === totalPages}
                      className="p-1 px-1.5 text-slate-400 bg-slate-50 border border-slate-200 rounded-md hover:bg-white hover:text-slate-600 transition-all shadow-sm active:scale-95 disabled:opacity-30 disabled:hover:bg-slate-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={handleLastPage}
                      disabled={currentPage === totalPages}
                      className="p-1 px-1.5 text-slate-400 bg-slate-50 border border-slate-200 rounded-md hover:bg-white hover:text-slate-600 transition-all shadow-sm active:scale-95 disabled:opacity-30 disabled:hover:bg-slate-50 disabled:cursor-not-allowed"
                    >
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </footer>
          )}
        </main>
      </div>

      <CreateNewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={addKB} />
    </div>
  );
}

export default App;
