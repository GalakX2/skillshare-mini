import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
// L'import est là, il va s'activer dès qu'on l'utilise plus bas
import SkillManager from './Partials/SkillManager';

export default function Edit({ auth, mustVerifyEmail, status, availableSkills, myOfferedSkills, myWantedSkills }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Profile</h2>}
        >
            <Head title="Profile" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Bloc 1 : Infos profil */}
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-xl"
                        />
                    </div>

                    {/* Bloc 2 : Mot de passe */}
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <UpdatePasswordForm className="max-w-xl" />
                    </div>
                    
                    {/* Bloc 3 : Compétences offertes */}
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <SkillManager
                            title="Compétences que je peux enseigner"
                            skills={availableSkills}
                            userSkills={myOfferedSkills}
                            routeNameAdd="skills.offered.store"
                            routeNameDelete="skills.offered.destroy"
                            className="max-w-xl"
                        />
                    </div>

                    {/* Bloc 4 : Compétences recherchées */}
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <SkillManager
                            title="Compétences que je veux apprendre"
                            skills={availableSkills}
                            userSkills={myWantedSkills}
                            routeNameAdd="skills.wanted.store"
                            routeNameDelete="skills.wanted.destroy"
                            className="max-w-xl"
                        />
                    </div>

                    {/* Bloc 5 : Supprimer le compte */}
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <DeleteUserForm className="max-w-xl" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}