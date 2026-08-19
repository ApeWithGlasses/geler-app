import { Search, SlidersHorizontal } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';

import { ShipmentCard } from '@/components/shipment-card';
import { FilterChip } from '@/components/ui/filter-chip';
import { shipments } from '@/data/shipments';
import { ShipmentStatus } from '@/types/shipment';

type FilterKey = ShipmentStatus | 'todos';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'pendiente', label: 'Pendiente' },
  { key: 'en_transito', label: 'En tránsito' },
  { key: 'entregado', label: 'Entregado' },
];

export default function EnviosScreen() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('todos');

  const filteredShipments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return shipments.filter((shipment) => {
      const matchesStatus = activeFilter === 'todos' || shipment.status === activeFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        shipment.id.toLowerCase().includes(normalizedQuery) ||
        shipment.customer.toLowerCase().includes(normalizedQuery);
      return matchesStatus && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <View className="flex-1 bg-surface pt-14">
      <View className="flex-row items-center justify-between px-4 pb-4">
        <Text className="text-2xl font-bold text-ink">Envíos</Text>
        <View className="flex-row gap-2">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
            <Search size={18} color="#111827" />
          </View>
          <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
            <SlidersHorizontal size={18} color="#111827" />
          </View>
        </View>
      </View>

      <View className="px-4 pb-4">
        <View className="h-12 flex-row items-center gap-2 rounded-xl bg-white px-4">
          <Search size={18} color="#9CA3AF" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar envío o cliente..."
            placeholderTextColor="#9CA3AF"
            className="flex-1 text-base text-ink"
          />
        </View>
      </View>

      <FlatList
        data={filteredShipments}
        keyExtractor={(item) => item.id}
        contentContainerClassName="gap-3 px-4 pb-8"
        ListHeaderComponent={
          <View className="mb-3 flex-row flex-wrap gap-2">
            {filters.map((filter) => (
              <FilterChip
                key={filter.key}
                label={filter.label}
                active={activeFilter === filter.key}
                onPress={() => setActiveFilter(filter.key)}
              />
            ))}
          </View>
        }
        renderItem={({ item }) => <ShipmentCard shipment={item} variant="full" />}
        ItemSeparatorComponent={() => <View className="h-3" />}
      />
    </View>
  );
}
