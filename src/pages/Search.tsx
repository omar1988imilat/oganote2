import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowLeft, BookOpen, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import YAML from "yaml"; // Assuming 'yaml' package is available for parsing front matter

interface SearchItem {
  title: string;
  category: string;
  content: string;
  tags: string[];
  type: string; // This will be derived from the first tag or a default
  path: string;
}

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchItem[]>([]);
  const [searchableContent, setSearchableContent] = useState<SearchItem[]>([]);
  const [isLoadingNotes, setIsLoadingNotes] = useState(true); // New state for loading notes

  // Function to extract front matter and content from Markdown
  const parseMarkdownFile = (markdownContent: string, filePath: string): SearchItem => {
    const frontMatterRegex = /^---\s*([\s\S]*?)\s*---/;
    const match = markdownContent.match(frontMatterRegex);
    let frontMatter: any = {};
    let content = markdownContent;

    if (match && match[1]) {
      try {
        frontMatter = YAML.parse(match[1]);
        content = markdownContent.slice(match[0].length).trim();
      } catch (e) {
        console.error("Error parsing YAML front matter:", e);
      }
    }

    const title = frontMatter.title || filePath.split('/').pop()?.replace(/\.md$/, '').replace(/[-_]/g, ' ') || 'Untitled Note';
    const tags: string[] = Array.isArray(frontMatter.tags)
                           ? frontMatter.tags.map((tag: any) => String(tag).toLowerCase())
                           : [];
    const category = tags.length > 0 ? tags[0] : "general"; // Category is the first tag
    const type = category; // Using category as type for now, can be refined

    return {
      title,
      category,
      content,
      tags,
      type,
      path: filePath,
    };
  };

  useEffect(() => {
    const loadNotes = async () => {
      setIsLoadingNotes(true);
      try {
        const fileListResponse = await fetch('/api/list-files?path=uploaded_files/documents/'); // Assuming an API endpoint for listing files
        if (!fileListResponse.ok) {
          throw new Error('Failed to list files');
        }
        const fileList = await fileListResponse.json();
        
        const loadedNotes: SearchItem[] = [];
        for (const filePath of fileList) {
          // Skip the README.md file as it's not a medical note
          if (filePath.endsWith('README.md')) {
            continue;
          }
          try {
            const fileContentResponse = await fetch(`/api/read-file?path=${encodeURIComponent(filePath)}`); // Assuming an API endpoint for reading file content
            if (!fileContentResponse.ok) {
              throw new Error(`Failed to read file: ${filePath}`);
            }
            const markdownContent = await fileContentResponse.text();
            const note = parseMarkdownFile(markdownContent, filePath);
            loadedNotes.push(note);
          } catch (error) {
            console.error(`Error loading or parsing file ${filePath}:`, error);
          }
        }
        setSearchableContent(loadedNotes);
      } catch (error) {
        console.error("Error loading notes:", error);
      } finally {
        setIsLoadingNotes(false);
      }
    };

    loadNotes();
  }, []); // Empty dependency array means this runs once on mount

  useEffect(() => {
    const handleDynamicSearch = () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        return;
      }
  
      const results = searchableContent.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      
      setSearchResults(results);
    };

    // Trigger search whenever searchQuery or searchableContent changes (after initial load)
    if (!isLoadingNotes) { // Ensure search runs once content is loaded
      handleDynamicSearch();
    }
  }, [searchQuery, searchableContent, isLoadingNotes]); // Re-run search when query or content changes

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'anatomy': return 'bg-medical-blue';
      case 'procedure': return 'bg-medical-green';
      case 'embryology': return 'bg-medical-red';
      case 'complication': return 'bg-accent-gold';
      default: return 'bg-gray-500'; // Default for 'general' or other types
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center text-gray-600 hover:text-medical-blue">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-medical-blue rounded-lg flex items-center justify-center">
                <Search className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Search Notes</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-center}>Search Medical Notes</CardTitle>
            <CardDescription className="text-center">
              Find specific topics, procedures, anatomy, or clinical guidelines
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search for anatomy, procedures, guidelines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 text-lg py-3"
                  disabled={isLoadingNotes} // Disable input while loading notes
                />
              </div>
              {/* Removed the search button */}
            </div>

            {/* Quick Search Suggestions */}
            <div className=\"mt-4\">
              <p className=\"text-sm text-gray-600 mb-2\">Popular searches:</p>
              <div className=\"flex flex-wrap gap-2\">
                {[\"anatomy\", \"hernia\", \"vascular\", \"embryology\", \"trauma\", \"nerve injury\"].map((term) => (
                  <Badge
                    key={term}
                    variant=\"outline\"
                    className=\"cursor-pointer hover:bg-medical-blue hover:text-white\"
                    onClick={() => {
                      setSearchQuery(term);
                      // Search will trigger via useEffect when searchQuery changes
                    }}
                  >
                    {term}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchQuery && (
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {`Search Results for "${searchQuery}"`}
              {!isLoadingNotes && searchResults.length > 0 && (
                <span className="text-sm font-normal text-gray-600 ml-2">
                  ({searchResults.length} results found)
                </span>
              )}
            </h2>
          </div>
        )}

        {/* Results */}
        <div className="space-y-4">
          {isLoadingNotes ? (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-gray-600">Loading medical notes...</p>
              </CardContent>
            </Card>
          ) : searchResults.length > 0 ? (
            searchResults.map((result, index) => (
              <Link to={`/notes?path=${encodeURIComponent(result.path)}`} key={index}> {/* Link to the note */}
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 ${getTypeColor(result.type)} rounded-lg text-white`}>
                          <BookOpen className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900">{result.title}</h3>
                          <p className="text-sm text-gray-600">{result.category}</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-3 leading-relaxed line-clamp-2">{result.content}</p> {/* Truncate content preview */}

                    <div className="flex flex-wrap gap-2">
                      {result.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          ) : (
            /* No Results */
            (searchQuery || !isLoadingNotes) && ( // Show "No results" if searched or no notes loaded
              <Card>
                <CardContent className="text-center py-12">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
                  <p className="text-gray-600 mb-4">
                    Try different keywords or check your spelling
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchResults([]);
                    }}
                  >
                    Clear Search
                  </Button>
                </CardContent>
              </Card>
            )
          )}
        </div>

        {/* Search Tips */}
        {!searchQuery && !isLoadingNotes && ( // Only show tips if no search query and notes are loaded
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Search Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">What you can search for:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Anatomical structures (e.g., "axillary artery")</li>
                    <li>• Surgical procedures (e.g., "hernia repair")</li>
                    <li>• Clinical guidelines (e.g., "trauma management")</li>
                    <li>• Embryological origins</li>
                    <li>• Nerve injuries and complications</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Search examples:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• "triangle of doom"</li>
                    <li>• "femoral triangle"</li>
                    <li>• "parathyroid embryology"</li>
                    <li>• "nerve injury complications"</li>
                    <li>• "vascular anatomy"</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SearchPage;