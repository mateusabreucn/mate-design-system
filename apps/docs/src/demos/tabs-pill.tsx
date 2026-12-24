import { Tabs, TabsContent, TabsList, TabsTrigger } from '@mate-ui/react';

export default function TabsPillDemo() {
  return (
    <Tabs defaultValue="month" className="items-center">
      <TabsList variant="pill">
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
        <TabsTrigger value="year">Year</TabsTrigger>
      </TabsList>
      <TabsContent value="week" className="type-display text-4xl">
        312 clicks
      </TabsContent>
      <TabsContent value="month" className="type-display text-4xl">
        1,284 clicks
      </TabsContent>
      <TabsContent value="year" className="type-display text-4xl">
        14,920 clicks
      </TabsContent>
    </Tabs>
  );
}
