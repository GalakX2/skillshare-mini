import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Bienvenue" />
            
            <div className="relative min-h-screen bg-white selection:bg-indigo-500 selection:text-white flex flex-col">
                
                {/* --- Navigation (Haut Droite) --- */}
                <div className="p-6 text-right z-10">
                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="font-semibold text-gray-600 hover:text-gray-900 focus:outline focus:outline-2 focus:rounded-sm focus:outline-indigo-500"
                        >
                            Mon Tableau de bord
                        </Link>
                    ) : (
                        <div className="space-x-4">
                            <Link
                                href={route('login')}
                                className="font-semibold text-gray-600 hover:text-gray-900 focus:outline focus:outline-2 focus:rounded-sm focus:outline-indigo-500"
                            >
                                Connexion
                            </Link>

                            <Link
                                href={route('register')}
                                className="font-semibold px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-500 transition focus:outline focus:outline-2 focus:rounded-sm focus:outline-indigo-500"
                            >
                                Inscription
                            </Link>
                        </div>
                    )}
                </div>

                {/* --- Contenu Central --- */}
                <main className="flex-grow flex flex-col items-center justify-center px-6 text-center -mt-16">
                    
                    {/* Logo / Icône Symbolique */}
                    <div className="mb-8 p-4 bg-indigo-50 rounded-full">
                        <svg 
                            className="w-16 h-16 text-indigo-600" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24" 
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                    </div>

                    {/* Titre Principal */}
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6">
                        Find Your <span className="text-indigo-600">Skill</span>
                    </h1>

                    {/* Sous-titre / Slogan */}
                    <p className="max-w-2xl text-lg md:text-xl text-gray-500 mb-10 leading-relaxed">
                        La plateforme collaborative pour échanger vos savoirs. <br className="hidden md:inline"/>
                        Enseignez ce que vous maîtrisez, apprenez ce qui vous passionne.
                    </p>

                    {/* Boutons d'action */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        {!auth.user ? (
                            <>
                                <Link
                                    href={route('register')}
                                    className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-500 transition-all transform hover:-translate-y-1"
                                >
                                    Rejoindre la communauté
                                </Link>
                                <Link
                                    href={route('login')}
                                    className="px-8 py-3 bg-white text-indigo-600 font-bold border border-indigo-200 rounded-lg hover:bg-gray-50 transition-all"
                                >
                                    Se connecter
                                </Link>
                            </>
                        ) : (
                            <Link
                                href={route('users.index')}
                                className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-50 transition-all transform hover:-translate-y-1"
                            >
                                Explorer les compétences
                            </Link>
                        )}
                    </div>

                    {/* Petite liste de compétences populaires (Décoration) */}
                    <div className="mt-16 pt-8 border-t border-gray-100">
                        <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold mb-4">
                            Compétences populaires
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {['PHP', 'React', 'Docker', 'Guitare', 'Excel', 'Marketing'].map((skill) => (
                                <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </main>

                {/* --- Footer Simple --- */}
                <footer className="py-6 text-center text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} SkillShare Mini. Projet FOAD.
                </footer>
            </div>
        </>
    );
}