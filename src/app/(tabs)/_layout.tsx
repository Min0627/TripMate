// The layout for the four main screens: Home, Trips, Explore and You.
//
// "Tabs", "TabList", "TabTrigger" and "TabSlot" come from Expo Router's headless tabs: they
// handle switching screens, and we supply the looks (see components/TabBar.tsx).
//  - TabSlot is where the current screen is shown.
//  - TabList is the bar. Each TabTrigger is one button: "name" is its id, "href" is its screen.

import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { TabBarButton, TabBarList } from '../../components/TabBar';

export default function TabsLayout() {
  return (
    <Tabs>
      {/* By default the screen area grows to fit its content, so long screens could never scroll.
          "flex: 1" plus "minHeight: 0" pins it to the space on the screen instead. */}
      <TabSlot style={{ flex: 1, minHeight: 0 }} />
      <TabList asChild>
        <TabBarList>
          <TabTrigger name="home" href="/" asChild>
            <TabBarButton label="Home" icon="home-outline" activeIcon="home" />
          </TabTrigger>
          <TabTrigger name="trips" href="/trips" asChild>
            <TabBarButton label="Trips" icon="briefcase-outline" activeIcon="briefcase" />
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabBarButton label="Explore" icon="compass-outline" activeIcon="compass" />
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabBarButton label="You" icon="person-circle-outline" activeIcon="person-circle" />
          </TabTrigger>
        </TabBarList>
      </TabList>
    </Tabs>
  );
}
