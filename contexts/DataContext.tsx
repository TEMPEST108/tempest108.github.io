
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project, Service, RoadmapItem, StatData, HeroText, Review, BlogPost } from '../types';
import { HERO_TEXT, PROJECTS, SERVICES, ROADMAP, SKILL_STATS, REVIEWS, BLOG_POSTS } from '../constants';
import { auth, db } from '../firebaseConfig';
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  User 
} from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  setDoc,
  query,
  orderBy 
} from 'firebase/firestore';

interface DataContextType {
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  
  heroText: HeroText;
  updateHeroText: (text: HeroText) => void;

  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Project) => void;
  deleteProject: (id: string) => void;

  services: Service[];
  addService: (service: Service) => void;
  updateService: (id: string, service: Service) => void;
  deleteService: (id: string) => void;

  roadmap: RoadmapItem[];
  addRoadmapItem: (item: RoadmapItem) => void;
  updateRoadmapItem: (id: string, item: RoadmapItem) => void;
  deleteRoadmapItem: (id: string) => void;

  skillStats: StatData[];
  updateSkillStats: (stats: StatData[]) => void;

  reviews: Review[];
  addReview: (review: Review) => void;
  updateReview: (id: string, review: Review) => void;
  deleteReview: (id: string) => void;

  blogPosts: BlogPost[];
  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (id: string, post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  
  resetData: () => void;
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Data States
  const [heroText, setHeroText] = useState<HeroText>(HERO_TEXT);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [roadmap, setRoadmap] = useState<RoadmapItem[]>([]);
  const [skillStats, setSkillStats] = useState<StatData[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Firestore Listeners
  useEffect(() => {
    const unsubHero = onSnapshot(doc(db, 'content', 'hero'), (doc) => {
      if (doc.exists()) setHeroText(doc.data() as HeroText);
    });

    const unsubProjects = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Project));
      setProjects(data.length > 0 ? data : PROJECTS); // Fallback to constants if empty for demo
    });

    const unsubServices = onSnapshot(collection(db, 'services'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Service));
      setServices(data.length > 0 ? data : SERVICES);
    });

    const unsubRoadmap = onSnapshot(collection(db, 'roadmap'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as RoadmapItem));
      setRoadmap(data.length > 0 ? data : ROADMAP);
    });

    const unsubSkills = onSnapshot(doc(db, 'content', 'skills'), (doc) => {
      if (doc.exists() && doc.data().stats) {
          setSkillStats(doc.data().stats);
      } else {
          setSkillStats(SKILL_STATS);
      }
    });

    const unsubReviews = onSnapshot(collection(db, 'reviews'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Review));
      setReviews(data.length > 0 ? data : REVIEWS);
    });

    const unsubBlog = onSnapshot(collection(db, 'blog'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as BlogPost));
      setBlogPosts(data.length > 0 ? data : BLOG_POSTS);
      setIsLoading(false);
    });

    return () => {
      unsubHero();
      unsubProjects();
      unsubServices();
      unsubRoadmap();
      unsubSkills();
      unsubReviews();
      unsubBlog();
    };
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  };

  const logout = () => {
    signOut(auth);
  };

  // --- CRUD Operations (Firestore) ---

  const updateHeroText = async (text: HeroText) => {
    await setDoc(doc(db, 'content', 'hero'), text);
  };

  const addProject = async (project: Project) => {
    const { id, ...data } = project; // Remove ID as firestore generates it
    await addDoc(collection(db, 'projects'), data);
  };

  const updateProject = async (id: string, project: Project) => {
    // We use setDoc with merge to ensure that if we are editing a "mock" item (which has an ID but no DB entry yet),
    // it gets created in the DB.
    const { id: _, ...data } = project;
    await setDoc(doc(db, 'projects', id), data, { merge: true });
  };

  const deleteProject = async (id: string) => {
    await deleteDoc(doc(db, 'projects', id));
  };

  const addService = async (service: Service) => {
    const { id, ...data } = service;
    await addDoc(collection(db, 'services'), data);
  };

  const updateService = async (id: string, service: Service) => {
    const { id: _, ...data } = service;
    await setDoc(doc(db, 'services', id), data, { merge: true });
  };

  const deleteService = async (id: string) => {
    await deleteDoc(doc(db, 'services', id));
  };

  const addRoadmapItem = async (item: RoadmapItem) => {
    const { id, ...data } = item;
    await addDoc(collection(db, 'roadmap'), data);
  };

  const updateRoadmapItem = async (id: string, item: RoadmapItem) => {
    const { id: _, ...data } = item;
    await setDoc(doc(db, 'roadmap', id), data, { merge: true });
  };

  const deleteRoadmapItem = async (id: string) => {
    await deleteDoc(doc(db, 'roadmap', id));
  };

  // Skills are stored as a single document array for simplicity
  const updateSkillStats = async (stats: StatData[]) => {
    await setDoc(doc(db, 'content', 'skills'), { stats });
  };

  const addReview = async (review: Review) => {
    const { id, ...data } = review;
    await addDoc(collection(db, 'reviews'), data);
  };

  const updateReview = async (id: string, review: Review) => {
    const { id: _, ...data } = review;
    await setDoc(doc(db, 'reviews', id), data, { merge: true });
  };

  const deleteReview = async (id: string) => {
    await deleteDoc(doc(db, 'reviews', id));
  };

  const addBlogPost = async (post: BlogPost) => {
    const { id, ...data } = post;
    await addDoc(collection(db, 'blog'), data);
  };

  const updateBlogPost = async (id: string, post: BlogPost) => {
    const { id: _, ...data } = post;
    await setDoc(doc(db, 'blog', id), data, { merge: true });
  };

  const deleteBlogPost = async (id: string) => {
    await deleteDoc(doc(db, 'blog', id));
  };

  const resetData = async () => {
    if (!user) {
        alert("Authentication required for database operations.");
        return;
    }
    
    if (!window.confirm("Initialize Database? This will upload all default content to Firestore, overwriting any existing data with the same IDs.")) {
        return;
    }

    setIsLoading(true);
    try {
        // 1. Hero Text
        await setDoc(doc(db, 'content', 'hero'), HERO_TEXT);
        
        // 2. Skills
        await setDoc(doc(db, 'content', 'skills'), { stats: SKILL_STATS });

        // 3. Collections helper
        const seedCollection = async (collectionName: string, items: any[]) => {
             const promises = items.map(item => {
                 const { id, ...data } = item;
                 // Use the ID from the constant to ensure consistency
                 return setDoc(doc(db, collectionName, id), data);
             });
             await Promise.all(promises);
        };

        await seedCollection('projects', PROJECTS);
        await seedCollection('services', SERVICES);
        await seedCollection('roadmap', ROADMAP);
        await seedCollection('reviews', REVIEWS);
        await seedCollection('blog', BLOG_POSTS);

        alert("Database seeded successfully. You can now edit all items.");
    } catch (error) {
        console.error("Error seeding database:", error);
        alert("Failed to seed database. Check console for details (permissions?).");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <DataContext.Provider value={{
      isAdmin: !!user,
      login,
      logout,
      heroText,
      updateHeroText,
      projects,
      addProject,
      updateProject,
      deleteProject,
      services,
      addService,
      updateService,
      deleteService,
      roadmap,
      addRoadmapItem,
      updateRoadmapItem,
      deleteRoadmapItem,
      skillStats,
      updateSkillStats,
      reviews,
      addReview,
      updateReview,
      deleteReview,
      blogPosts,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      resetData,
      isLoading
    }}>
      {children}
    </DataContext.Provider>
  );
};
