import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, users, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    // Fonction pour lancer la recherche quand on tape
    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('users.index'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Communauté</h2>}
        >
            <Head title="Communauté" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {/* Barre de recherche */}
                    <div className="bg-white p-4 shadow sm:rounded-lg mb-6 flex gap-4">
                        <input
                            type="text"
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm w-full"
                            placeholder="Rechercher une compétence (ex: PHP, Guitare...)"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button
                            onClick={handleSearch}
                            className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700"
                        >
                            Filtrer
                        </button>
                        {search && (
                            <button
                                onClick={() => { setSearch(''); router.get(route('users.index')); }}
                                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                            >
                                Reset
                            </button>
                        )}
                    </div>

                    {/* Liste des utilisateurs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {users.length > 0 ? (
                            users.map((user) => (
                                <div key={user.id} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{user.name}</h3>
                                    <div className="text-sm text-gray-600 mb-4">{user.email}</div>

                                    <div className="mb-2">
                                        <h4 className="font-semibold text-xs uppercase text-gray-500 mb-1">Enseigne :</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {user.skills_offered.length > 0 ? (
                                                user.skills_offered.map((item) => (
                                                    <span key={item.id} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                                        {item.skill.label}
                                                    </span>
                                                ))
                                            ) : (
                                                <span className="text-gray-400 text-xs italic">Rien pour l'instant</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-3 text-center text-gray-500">Aucun utilisateur trouvé avec cette compétence.</div>
                        )}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}