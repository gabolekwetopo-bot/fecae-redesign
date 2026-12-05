import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';

export function DynamicPage() {
  const { slug } = useParams<{ slug: string }>();
  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchPage() {
      if (!slug) return;
      
      try {
        const q = query(
          collection(db, 'pages'), 
          where('slug', '==', slug), 
          where('status', '==', 'published')
        );
        
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          setPageData({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() });
        } else {
          setError('Page not found or is currently a draft.');
        }
      } catch (err) {
        console.error("Error fetching page:", err);
        setError('An error occurred while loading the page.');
      } finally {
        setLoading(false);
      }
    }

    fetchPage();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500">Loading page...</p>
      </div>
    );
  }

  if (error || !pageData) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-serif text-brand-900 mb-4">Oops!</h1>
        <p className="text-gray-600 mb-8">{error}</p>
        <Link to="/"><Button variant="primary">Return Home</Button></Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader 
        title={pageData.title} 
        description="Dynamic page content generated from the FECAE CMS."
      />
      <Container className="py-16">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          {/* Using whitespace-pre-wrap to maintain line breaks from the textarea */}
          <div className="prose prose-brand max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
            {pageData.content}
          </div>
        </div>
      </Container>
    </div>
  );
}
