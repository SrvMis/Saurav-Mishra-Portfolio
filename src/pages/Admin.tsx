import React, { useState, useEffect } from 'react';
import { signInWithPopup, signOut, GoogleAuthProvider } from 'firebase/auth';
import { collection, query, orderBy, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { Lock, FileUp, Database, Activity, LogOut, Plus, Edit2, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const [user, setUser] = useState(auth.currentUser);
  const [messages, setMessages] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  
  // States for Projects CMS
  const [isEditingProject, setIsEditingProject] = useState(false);
  const [currentProject, setCurrentProject] = useState<any>({
    title: '', description: '', tags: '', metrics: '', link: ''
  });

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      fetchMessages();
      fetchProjects();
    }
  }, [user]);

  const fetchMessages = async () => {
    try {
      const q = query(collection(db, 'messages'), orderBy('submittedAt', 'desc'));
      const snap = await getDocs(q);
      setMessages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (e) {
      console.warn("Could not fetch messages", e);
    }
  };

  const fetchProjects = async () => {
    try {
      const q = query(collection(db, 'projects'));
      const snap = await getDocs(q);
      setProjects(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch(e) {
      console.warn("Could not fetch projects", e);
    }
  }

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      alert('Login failed: ' + err);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const p = {
        title: currentProject.title,
        description: currentProject.description,
        tags: typeof currentProject.tags === 'string' ? currentProject.tags.split(',').map((t: string) => t.trim()) : currentProject.tags,
        metrics: typeof currentProject.metrics === 'string' ? currentProject.metrics.split(',').map((m: string) => m.trim()) : currentProject.metrics,
        link: currentProject.link || '#'
      };

      if (currentProject.id) {
        await updateDoc(doc(db, 'projects', currentProject.id), p);
      } else {
        await addDoc(collection(db, 'projects'), { ...p, createdAt: serverTimestamp() });
      }
      setIsEditingProject(false);
      setCurrentProject({ title: '', description: '', tags: '', metrics: '', link: '' });
      fetchProjects();
    } catch (e: any) {
      alert('Error saving project: ' + e.message);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      await deleteDoc(doc(db, 'projects', id));
      fetchProjects();
    }
  };

  if (!user) {
    return (
      <div className="w-full max-w-sm mx-auto px-4 py-20">
        <div className="bg-white dark:bg-slate-800/40 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center shadow-lg">
          <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center rounded-full mb-6 shadow-inner">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold mb-6">{t('admin_access') || 'Admin Access'}</h2>
          <button onClick={handleLogin} className="w-full bg-blue-600 text-white rounded-xl py-3 font-medium hover:bg-blue-500 transition-colors flex items-center justify-center shadow-md">
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
         <h1 className="text-3xl font-bold">Admin Dashboard</h1>
         <button onClick={() => signOut(auth)} className="flex items-center text-sm font-medium text-slate-500 hover:text-red-500 transition-colors px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">
           <LogOut className="w-4 h-4 mr-2" /> Sign Out
         </button>
      </div>

      <div className="space-y-8">
        
        {/* Projects CMS Section */}
        <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-slate-700/50 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
             <div className="flex items-center space-x-3">
               <Database className="text-blue-500 w-6 h-6" />
               <h3 className="text-xl font-bold">Projects Content Management</h3>
             </div>
             {!isEditingProject && (
               <button 
                onClick={() => { setCurrentProject({ title: '', description: '', tags: '', metrics: '', link: '' }); setIsEditingProject(true); }}
                className="flex items-center text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors shadow-sm"
               >
                 <Plus className="w-4 h-4 mr-2" /> Add Project
               </button>
             )}
          </div>

          {isEditingProject ? (
            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h4 className="font-semibold mb-4">{currentProject.id ? 'Edit Project' : 'New Project'}</h4>
              <form onSubmit={handleSaveProject} className="space-y-4">
                <input required type="text" placeholder="Title" value={currentProject.title} onChange={e => setCurrentProject({...currentProject, title: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500/50" />
                <textarea required placeholder="Description" rows={3} value={currentProject.description} onChange={e => setCurrentProject({...currentProject, description: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500/50 resize-none" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required type="text" placeholder="Tags (comma separated)" value={Array.isArray(currentProject.tags) ? currentProject.tags.join(', ') : currentProject.tags} onChange={e => setCurrentProject({...currentProject, tags: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500/50" />
                  <input required type="text" placeholder="Metrics (comma separated)" value={Array.isArray(currentProject.metrics) ? currentProject.metrics.join(', ') : currentProject.metrics} onChange={e => setCurrentProject({...currentProject, metrics: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500/50" />
                </div>
                <input type="text" placeholder="Link (optional)" value={currentProject.link} onChange={e => setCurrentProject({...currentProject, link: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500/50" />
                <div className="flex space-x-3 pt-2">
                  <button type="submit" className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-500 transition-colors shadow-sm">Save</button>
                  <button type="button" onClick={() => setIsEditingProject(false)} className="px-6 py-2.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">Cancel</button>
                </div>
              </form>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map(p => (
                <div key={p.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 flex flex-col justify-between group flex-1">
                  <div>
                    <h4 className="font-bold mb-2 text-slate-800 dark:text-white">{p.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">{p.description}</p>
                  </div>
                  <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <button onClick={() => { setCurrentProject(p); setIsEditingProject(true); }} className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDeleteProject(p.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && (
                <div className="col-span-full py-8 text-center text-slate-500">
                  No projects found. Add one above!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Analytics & Messages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-slate-700/50 shadow-sm">
               <div className="flex items-center space-x-3 mb-4">
                 <Activity className="text-emerald-500 w-5 h-5" />
                 <h3 className="font-bold">Site Analytics</h3>
               </div>
               <p className="text-sm text-slate-500 mb-2">Total Page Views (Mock)</p>
               <p className="text-3xl font-bold tracking-tight">1,248</p>
               <p className="text-xs text-emerald-500 mt-2 font-medium">+12% this week</p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-slate-700/50 shadow-sm">
               <div className="flex items-center space-x-3 mb-4">
                 <FileUp className="text-indigo-500 w-5 h-5" />
                 <h3 className="font-bold">Document Hub</h3>
               </div>
               <p className="text-sm text-slate-500 mb-4">Upload CV updates, certs, or private records.</p>
               <button className="w-full py-3 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                 Select File...
               </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-slate-700/50 shadow-sm h-full">
              <div className="flex items-center space-x-3 mb-6">
                 <Database className="text-purple-500 w-5 h-5" />
                 <h3 className="font-bold">Recent Messages</h3>
               </div>
               {messages.length === 0 ? (
                 <div className="h-40 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl">
                    <p className="text-slate-500 text-sm font-medium">No messages yet.</p>
                 </div>
               ) : (
                 <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                   {messages.map(msg => (
                     <div key={msg.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/50 transition-colors hover:border-blue-200 dark:hover:border-slate-700">
                       <div className="flex justify-between items-start mb-3">
                         <div>
                           <span className="font-bold text-[15px]">{msg.name}</span>
                           <span className="text-sm text-slate-500 ml-2">({msg.email})</span>
                         </div>
                         <span className="text-[11px] font-mono text-slate-400 bg-white dark:bg-slate-800 px-2 py-1 rounded shadow-sm border border-slate-100 dark:border-slate-700">
                           {msg.submittedAt?.toDate ? msg.submittedAt.toDate().toLocaleDateString() : 'Just now'}
                         </span>
                       </div>
                       <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{msg.message}</p>
                     </div>
                   ))}
                 </div>
               )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
