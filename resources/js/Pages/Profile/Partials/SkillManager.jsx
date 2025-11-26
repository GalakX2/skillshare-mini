import { useForm } from '@inertiajs/react';

export default function SkillManager({ title, skills, userSkills, routeNameAdd, routeNameDelete, className = '' }) {
    const { data, setData, post, processing, reset } = useForm({
        skill_id: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route(routeNameAdd), {
            onSuccess: () => reset(),
        });
    };

    // Fonction pour gérer la suppression via Inertia Link ou router
    const handleDelete = (id) => {
        if (confirm('Êtes-vous sûr ?')) {
            // On utilise le router global importé ou le hook useForm delete qui est plus complexe pour des listes.
            // Ici méthode simple avec le router Inertia importé manuellement
            window.location.href = route(routeNameDelete, id);
            // Note: En "vrai" Inertia pur, on utiliserait <Link method="delete">, voir ci-dessous.
        }
    };

    // Alternative propre avec Link
    // Il faut importer Link en haut : import { Link } from '@inertiajs/react';

    return (
        <section className={className}>
            <header>
                <h2 className="text-lg font-medium text-gray-900">{title}</h2>
                <p className="mt-1 text-sm text-gray-600">Gérez vos compétences ici.</p>
            </header>

            {/* Formulaire d'ajout */}
            <form onSubmit={submit} className="mt-6 flex gap-4">
                <select
                    value={data.skill_id}
                    onChange={(e) => setData('skill_id', e.target.value)}
                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm block w-full"
                    required
                >
                    <option value="">Sélectionner une compétence...</option>
                    {skills.map((skill) => (
                        <option key={skill.id} value={skill.id}>
                            {skill.label}
                        </option>
                    ))}
                </select>

                <button
                    disabled={processing}
                    className="inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700 focus:bg-gray-700 active:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                >
                    Ajouter
                </button>
            </form>

            {/* Liste des compétences actuelles */}
            <ul className="mt-6 space-y-2">
                {userSkills.map((item) => (
                    <li key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded shadow-sm">
                        <span className="text-gray-800">{item.skill.label}</span>

                        {/* Utilisation d'un formulaire caché ou Link method="delete" pour la suppression */}
                        <div className="text-red-600 cursor-pointer hover:underline text-sm">
                            {/* Pour simplifier l'exemple, on utilise un composant Link Inertia ici */}
                            <a
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    // Utilisation de Inertia router manuel pour delete
                                    import('@inertiajs/react').then(({ router }) => {
                                        router.delete(route(routeNameDelete, item.id));
                                    });
                                }}
                            >
                                Supprimer
                            </a>
                        </div>
                    </li>
                ))}
                {userSkills.length === 0 && (
                    <li className="text-gray-500 italic text-sm">Aucune compétence listée.</li>
                )}
            </ul>
        </section>
    );
}