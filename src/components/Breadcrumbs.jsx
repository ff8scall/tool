import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ChevronRight, Home } from 'lucide-react';
import { tools } from '../data/tools';

const Breadcrumbs = () => {
    const location = useLocation();
    const { t, lang, getLocalizedPath } = useLanguage();
    
    const pathnames = location.pathname.split('/').filter((x) => x && x !== 'ko' && x !== 'en');
    
    // Don't show breadcrumbs on home page
    if (pathnames.length === 0 && (location.pathname === '/' || location.pathname === '/ko' || location.pathname === '/en' || location.pathname === '/ko/' || location.pathname === '/en/')) {
        return null;
    }

    // Find tool title if it's a tool page
    const currentPath = `/${pathnames.join('/')}`;
    const matchingTool = tools.find(t => t.path === currentPath);
    
    return (
        <nav aria-label="Breadcrumb" className="mb-6 flex overflow-x-auto no-scrollbar py-1">
            <ol className="flex items-center space-x-2 text-sm text-muted-foreground whitespace-nowrap">
                <li className="flex items-center">
                    <Link 
                        to={getLocalizedPath('/')} 
                        className="hover:text-primary transition-colors flex items-center gap-1"
                    >
                        <Home className="w-4 h-4" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>
                
                {pathnames.map((value, index) => {
                    const last = index === pathnames.length - 1;
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                    
                    // Localization for category
                    let label = value;
                    if (value === 'category') return null; // Skip 'category' segment
                    
                    if (pathnames[index-1] === 'category') {
                        label = t(`common.categories.${value}`);
                    } else if (matchingTool && last) {
                        label = t(`tools.${matchingTool.id}.title`).split('|')[0].trim();
                    } else {
                        // Capitalize and replace hyphens
                        label = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');
                    }

                    return (
                        <li key={to} className="flex items-center">
                            <ChevronRight className="w-4 h-4 mx-1 flex-shrink-0 opacity-40" />
                            {last ? (
                                <span className="font-bold text-foreground truncate max-w-[200px]" aria-current="page">
                                    {label}
                                </span>
                            ) : (
                                <Link 
                                    to={getLocalizedPath(to)} 
                                    className="hover:text-primary transition-colors"
                                >
                                    {label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default Breadcrumbs;
