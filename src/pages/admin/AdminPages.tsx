import { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { CheckCircle, Trash2 } from 'lucide-react';

interface PageData {
  id: string;
  title: string;
  slug: string;
  status: string;
  content: string;
}

export function AdminPages() {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    status: 'draft'
  });
  const [pages, setPages] = useState<PageData[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');

  // Fetch pages on load
  const fetchPages = async () => {
    setIsLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'pages'));
      const pagesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as PageData[];
      setPages(pagesData);
    } catch (error) {
      console.error("Error fetching pages:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage('');

    try {
      await addDoc(collection(db, 'pages'), {
        ...formData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      
      setMessage('Page created successfully!');
      setFormData({ title: '', slug: '', content: '', status: 'draft' });
      fetchPages(); // Refresh the list
    } catch (error: any) {
      console.error("Error adding document: ", error);
      setMessage(`Error: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this page?")) return;
    
    try {
      await deleteDoc(doc(db, 'pages', id));
      fetchPages(); // Refresh the list
    } catch (error) {
      console.error("Error deleting document: ", error);
      setMessage('Error deleting page.');
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    setFormData({ ...formData, title, slug });
  };

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-gray-800">Manage Pages</h1>
        <p className="text-gray-500 mt-2">Create and edit static pages for the public website.</p>
      </div>

      {message && (
        <div className={`p-4 mb-6 rounded-lg border flex items-center ${message.includes('Error') ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
          {message.includes('Error') ? null : <CheckCircle className="w-5 h-5 mr-2" />}
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Create Form */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Create New Page</h2>
          
          <form onSubmit={handleSubmit}>
            <Input 
              label="Page Title" 
              value={formData.title}
              onChange={handleTitleChange}
              required
              placeholder="e.g., Our History"
            />
            <Input 
              label="URL Slug (Auto-generated)" 
              value={formData.slug}
              onChange={(e) => setFormData({...formData, slug: e.target.value})}
              required
              placeholder="e.g., our-history"
            />

            <Textarea 
              label="Page Content" 
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              required
              placeholder="Write your page content here..."
              rows={6}
            />

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <div className="flex justify-end pt-4 border-t">
              <Button type="submit" variant="primary" disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Page'}
              </Button>
            </div>
          </form>
        </div>

        {/* Pages List */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Existing Pages</h2>
          
          {isLoading ? (
            <p className="text-gray-500">Loading pages...</p>
          ) : pages.length === 0 ? (
            <p className="text-gray-500 italic">No pages created yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-sm text-gray-500">
                    <th className="py-3 px-2 font-medium">Title</th>
                    <th className="py-3 px-2 font-medium">Status</th>
                    <th className="py-3 px-2 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pages.map((page) => (
                    <tr key={page.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-2 font-medium text-gray-800">{page.title}</td>
                      <td className="py-4 px-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          page.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {page.status.charAt(0).toUpperCase() + page.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-2 text-right">
                        <button 
                          onClick={() => handleDelete(page.id)}
                          className="text-red-500 hover:text-red-700 p-2"
                          title="Delete Page"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
