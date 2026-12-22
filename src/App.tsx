import { useState } from 'react';
import AddPetModal from '@/components/AddPetModal';
import AdventuresScreen from '@/components/AdventuresScreen';
import AppHeader from '@/components/AppHeader';
import BottomNav from '@/components/BottomNav';
import CareScreen from '@/components/CareScreen';
import DiaryView from '@/components/DiaryView';
import DogSwitcher from '@/components/DogSwitcher';
import HomeScreen from '@/components/HomeScreen';
import ObserveScreen from '@/components/ObserveScreen';
import OnboardingScreen from '@/components/OnboardingScreen';
import type { DogProfileFormValues } from '@/components/DogProfileForm';
import { ADVENTURES, HUSKY_PHOTO } from '@/data';
import type { CareMoment, CareTask, DogProfile, Moment, Observation, Pet, Section } from '@/data';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const INITIAL_MOMENTS: Moment[] = [
  { id: 'moment-1', date: '14 декабря 2026', title: 'На прогулке', description: 'Разбудил меня холодным носом и повёл встречать первый снег.', image: 'https://images.pexels.com/photos/3225479/pexels-photo-3225479.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'moment-2', date: '9 декабря 2026', title: 'Семейный лист', description: 'Нашёл свой любимый мячик за диваном и был очень доволен находке.', image: HUSKY_PHOTO },
  { id: 'moment-3', date: '1 декабря 2026', title: 'Закат у реки', description: 'Гонки с голубями на площади. Улыбался весь квартал.', image: 'https://images.pexels.com/photos/2762180/pexels-photo-2762180.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const INITIAL_OBSERVATIONS: Observation[] = [
  { id: 'observation-1', text: 'Знает все тропинки в парке', comment: 'Короткая дорога — не его стиль' },
  { id: 'observation-2', text: 'Прячет любимый мячик за диваном', comment: 'Вспоминает о нём через несколько дней' },
  { id: 'observation-3', text: 'Любит устраивать гонки с голубями', comment: 'На площади снова было представление' },
];

const INITIAL_TASKS: CareTask[] = [
  { id: 'care-brush', title: 'Расчесать шерсть', comment: '' },
  { id: 'care-bath', title: 'Искупать', comment: '' },
  { id: 'care-paws', title: 'Проверить лапы', comment: '' },
  { id: 'care-treat', title: 'Попробовать новое лакомство', comment: '' },
];

function readStored<T>(key: string): T | null {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch {
    return null;
  }
}

function normalizeDog(dog: Pet, additions: Partial<DogProfile> = {}): DogProfile {
  return {
    ...dog,
    moments: additions.moments ?? [],
    favoriteAdventureIds: additions.favoriteAdventureIds ?? [],
    completedAdventureIds: additions.completedAdventureIds ?? [],
    observations: additions.observations ?? [],
  };
}

function getInitialDogs(): DogProfile[] {
  const currentDogs = readStored<DogProfile[]>('mybro-dogs');
  if (currentDogs?.length) return currentDogs.map((dog) => normalizeDog(dog, dog));

  const legacyPets = readStored<Pet[]>('mybro-pets');
  if (!legacyPets?.length) return [];

  const legacyMoments = readStored<Moment[]>('mybro-moments') ?? INITIAL_MOMENTS;
  const legacyFavorites = readStored<string[]>('mybro-favorite-adventures') ?? [];
  const legacyCompleted = readStored<string[]>('mybro-completed-adventures') ?? [];
  const legacyObservations = readStored<Observation[]>('mybro-observations') ?? INITIAL_OBSERVATIONS;

  return legacyPets.map((dog, index) => normalizeDog(dog, index === 0 ? {
    moments: legacyMoments,
    favoriteAdventureIds: legacyFavorites,
    completedAdventureIds: legacyCompleted,
    observations: legacyObservations,
  } : undefined));
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export default function App() {
  const [section, setSection] = useState<Section>('home');
  const [dogs, setDogs] = useLocalStorage<DogProfile[]>('mybro-dogs', getInitialDogs());
  const [selectedDogId, setSelectedDogId] = useLocalStorage<string | null>('mybro-selected-dog', null);
  const [careTasks, setCareTasks] = useLocalStorage<CareTask[]>('mybro-care-tasks', INITIAL_TASKS);
  const [careMoments, setCareMoments] = useLocalStorage<CareMoment[]>('mybro-care-moments', []);
  const [completedCareTaskIds, setCompletedCareTaskIds] = useLocalStorage<string[]>('mybro-completed-care', []);
  const [adventurePhotos, setAdventurePhotos] = useLocalStorage<Record<string, string>>('mybro-adventure-photos', {});
  const [isProfileModalOpen, setProfileModalOpen] = useState(false);
  const [editingDogId, setEditingDogId] = useState<string | null>(null);
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null);

  const activeDogId = selectedDogId && dogs.some((dog) => dog.id === selectedDogId) ? selectedDogId : dogs[0]?.id ?? '';
  const currentDog = dogs.find((dog) => dog.id === activeDogId) ?? null;
  const diaryDog = dogs.find((dog) => dog.id === selectedPetId) ?? null;
  const editingDog = dogs.find((dog) => dog.id === editingDogId) ?? null;

  const createDog = (values: DogProfileFormValues) => {
    const newDog: DogProfile = {
      id: `dog-${Date.now()}`,
      name: values.name,
      species: 'Собака',
      breed: values.breed,
      age: values.age,
      photo: values.photo,
      tagline: values.tagline,
      entries: [],
      moments: [],
      favoriteAdventureIds: [],
      completedAdventureIds: [],
      observations: [],
    };
    setDogs((current) => [...current, newDog]);
    setSelectedDogId(newDog.id);
    setSection('home');
  };

  const saveDog = (values: DogProfileFormValues) => {
    if (editingDogId) {
      setDogs((current) => current.map((dog) => dog.id === editingDogId ? { ...dog, name: values.name, breed: values.breed, age: values.age, photo: values.photo, tagline: values.tagline } : dog));
    } else {
      createDog(values);
    }
    setProfileModalOpen(false);
    setEditingDogId(null);
  };

  const updateCurrentDog = (update: (dog: DogProfile) => DogProfile) => {
    if (!activeDogId) return;
    setDogs((current) => current.map((dog) => dog.id === activeDogId ? update(dog) : dog));
  };

  const addMoment = (values: { date: string; title: string; description: string; image: string }) => {
    const parsedDate = new Date(`${values.date}T12:00:00`);
    const moment: Moment = { id: `moment-${Date.now()}`, date: Number.isNaN(parsedDate.getTime()) ? values.date : formatDate(parsedDate), title: values.title, description: values.description, image: values.image };
    updateCurrentDog((dog) => ({ ...dog, moments: [moment, ...dog.moments] }));
  };

  const updateMoment = (id: string, values: { date: string; title: string; description: string; image: string }) => {
    const parsedDate = new Date(`${values.date}T12:00:00`);
    updateCurrentDog((dog) => ({ ...dog, moments: dog.moments.map((moment) => moment.id === id ? { ...moment, date: Number.isNaN(parsedDate.getTime()) ? values.date : formatDate(parsedDate), title: values.title, description: values.description, image: values.image } : moment) }));
  };

  const deleteMoment = (id: string) => {
    updateCurrentDog((dog) => ({ ...dog, moments: dog.moments.filter((moment) => moment.id !== id) }));
  };

  const toggleId = (ids: string[], id: string) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
  const toggleFavorite = (id: string) => updateCurrentDog((dog) => ({ ...dog, favoriteAdventureIds: toggleId(dog.favoriteAdventureIds, id) }));
  const toggleCompletedAdventure = (id: string) => updateCurrentDog((dog) => ({ ...dog, completedAdventureIds: toggleId(dog.completedAdventureIds, id) }));
  const saveObservation = (observation: Observation) => updateCurrentDog((dog) => ({ ...dog, observations: dog.observations.some((item) => item.id === observation.id) ? dog.observations.map((item) => item.id === observation.id ? observation : item) : [observation, ...dog.observations] }));
  const deleteObservation = (id: string) => updateCurrentDog((dog) => ({ ...dog, observations: dog.observations.filter((item) => item.id !== id) }));
  const assignObservationSymbols = (assignments: Record<string, string>) => updateCurrentDog((dog) => ({ ...dog, observations: dog.observations.map((item) => assignments[item.id] ? { ...item, symbol: assignments[item.id] } : item) }));
  const addCareTask = (task: CareTask) => setCareTasks((current) => [...current, task]);
  const completeCareTask = (task: CareTask) => {
    setCompletedCareTaskIds((ids) => ids.includes(task.id) ? ids : [...ids, task.id]);
    setCareMoments((current) => current.some((item) => item.title === task.title) ? current : [{ id: `care-moment-${Date.now()}`, title: task.title, date: formatDate(new Date()), comment: task.comment, image: task.image }, ...current]);
  };

  if (!dogs.length) return <div className="min-h-screen bg-paper-50 font-sans text-charcoal-700"><OnboardingScreen onCreate={createDog} /></div>;

  const goHome = () => { setSelectedPetId(null); setSection('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const openAddDog = () => { setEditingDogId(null); setProfileModalOpen(true); };
  const openEditDog = () => { setEditingDogId(activeDogId); setProfileModalOpen(true); };
  const changeDog = (id: string) => { setSelectedDogId(id); setSelectedPetId(null); setSection('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const content = diaryDog ? <><AppHeader section="home" /><main className="px-5 pb-10 pt-3 sm:px-8 sm:pt-6"><DiaryView pet={diaryDog} onBack={() => setSelectedPetId(null)} /></main></> : section === 'home' ? <HomeScreen key={currentDog!.id} pet={currentDog!} moments={currentDog!.moments} onAddMoment={addMoment} onUpdateMoment={updateMoment} onDeleteMoment={deleteMoment} onOpenDiary={() => setSelectedPetId(currentDog!.id)} onAddPet={openAddDog} /> : section === 'adventures' ? <AdventuresScreen key={currentDog!.id} adventures={ADVENTURES} favoriteIds={currentDog!.favoriteAdventureIds} completedIds={currentDog!.completedAdventureIds} onToggleFavorite={toggleFavorite} onToggleCompleted={toggleCompletedAdventure} completionPhotos={adventurePhotos} onSaveCompletionPhoto={(id, image) => setAdventurePhotos((current) => ({ ...current, [id]: image }))} onBack={goHome} /> : section === 'observe' ? <ObserveScreen key={currentDog!.id} pet={currentDog!} observations={currentDog!.observations} onSave={saveObservation} onDelete={deleteObservation} onAssignSymbols={assignObservationSymbols} onBack={goHome} /> : <CareScreen tasks={careTasks} moments={careMoments} completedTaskIds={completedCareTaskIds} onAddTask={addCareTask} onCompleteTask={completeCareTask} onBack={goHome} />;

  return <div className="min-h-screen bg-paper-50 font-sans text-charcoal-700"><div className="mx-auto min-h-screen w-full max-w-5xl pb-20 sm:border-x sm:border-charcoal-700/10"><DogSwitcher dogs={dogs} selectedDogId={activeDogId} onSelect={changeDog} onAdd={openAddDog} onEdit={openEditDog} />{content}</div><BottomNav section={diaryDog ? 'home' : section} onChange={(nextSection) => { setSelectedPetId(null); setSection(nextSection); window.scrollTo({ top: 0, behavior: 'smooth' }); }} /><AddPetModal open={isProfileModalOpen} initialValues={editingDog ? { name: editingDog.name, breed: editingDog.breed, age: editingDog.age, tagline: editingDog.tagline, photo: editingDog.photo } : undefined} onAdd={saveDog} onClose={() => { setProfileModalOpen(false); setEditingDogId(null); }} /></div>;
}
