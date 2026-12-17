// The layout for the four main screens. This is where the floating island bar is set up.
//
// "Tabs", "TabList", "TabTrigger" and "TabSlot" come from Expo Router's headless tabs: they
// handle switching screens, and we supply the looks (see components/IslandNav.tsx).
//  - TabSlot is where the current screen is shown.
//  - TabList is the bar. Each TabTrigger is one button: "name" is its id, "href" is its screen.

import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { IslandButton, IslandTabList } from '../../components/IslandNav';
import { useProfile } from '../../context/ProfileContext';

export default function TabsLayout() {
  const { profile } = useProfile();

  return (
    <Tabs>
      {/* By default the screen area grows to fit its content, so long screens could never scroll.
          "flex: 1" plus "minHeight: 0" pins it to the space on the screen instead. */}
      <TabSlot style={{ flex: 1, minHeight: 0 }} />
      <TabList asChild>
        <IslandTabList>
          <TabTrigger name="home" href="/" asChild>
            <IslandButton
              label="Home"
              icon={{ ios: 'house.fill', android: 'home', web: 'home' }}
            />
          </TabTrigger>
          <TabTrigger name="trips" href="/trips" asChild>
            <IslandButton
              label="Trips"
              icon={{ ios: 'suitcase.fill', android: 'luggage', web: 'luggage' }}
            />
          </TabTrigger>
          <TabTrigger name="passport" href="/passport" asChild>
            <IslandButton
              label="Passport"
              icon={{ ios: 'book.closed.fill', android: 'book_2', web: 'book_2' }}
            />
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            {/* The Profile button shows your own avatar instead of an icon. */}
            <IslandButton label="Profile" avatar={profile.avatar} />
          </TabTrigger>
        </IslandTabList>
      </TabList>
    </Tabs>
  );
}
