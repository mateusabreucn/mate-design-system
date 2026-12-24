import { Tabs, TabsContent, TabsList, TabsTrigger } from '@mate-ui/react';

export default function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="clicks">Clicks</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-sm text-muted-foreground">
        A summary of the link and where it points.
      </TabsContent>
      <TabsContent value="clicks" className="text-sm text-muted-foreground">
        Visits over time, by country and by device.
      </TabsContent>
      <TabsContent value="settings" className="text-sm text-muted-foreground">
        Expiry, password and click limits.
      </TabsContent>
    </Tabs>
  );
}
