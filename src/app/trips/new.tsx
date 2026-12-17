// Screen for creating a trip. All the form logic lives in TripForm.

import { router } from 'expo-router';
import TripForm from '../../components/TripForm';
import { useTrips } from '../../context/TripsContext';
import { TripInput } from '../../types/trip';

export default function NewTripScreen() {
  const { addTrip } = useTrips();

  const handleSubmit = (values: TripInput) => {
    addTrip(values);
    router.back(); // return to wherever the user came from
  };

  return <TripForm submitLabel="Create trip" onSubmit={handleSubmit} />;
}
