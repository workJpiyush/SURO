/**
 * Mock data generators for SURO demo
 * Shows how the system works with sample data
 */

export const generateMockTransport = () => ({
  optimized_route: ["Central Hub", "District Center", "Community Center", "Industrial Zone"],
  total_distance_km: 45.3,
  estimated_time_min: 52,
  fuel_saved_liters: 12.5,
  co2_reduced_kg: 28.7,
});

export const generateMockTraffic = () => [
  { road_id: "RD001", road_name: "Main Street", congestion_level: "low", avg_speed_kmh: 65, vehicles_count: 120 },
  { road_id: "RD002", road_name: "Central Avenue", congestion_level: "medium", avg_speed_kmh: 45, vehicles_count: 280 },
  { road_id: "RD003", road_name: "Highway 5", congestion_level: "high", avg_speed_kmh: 30, vehicles_count: 520 },
  { road_id: "RD004", road_name: "Downtown Loop", congestion_level: "medium", avg_speed_kmh: 40, vehicles_count: 350 },
];

export const generateMockFood = () => ({
  surplus: [
    { id: "F001", source: "Central Market", food_type: "Fresh Vegetables", quantity_kg: 45, status: "Pending", pickup_location: "Market A", delivery_location: "Community Food Bank - Zone A", estimated_kg_to_save: 45 },
    { id: "F002", source: "Restaurant ABC", food_type: "Cooked Meals", quantity_kg: 28, status: "In Transit", pickup_location: "Restaurant District", delivery_location: "Food Charity Center", estimated_kg_to_save: 28 },
    { id: "F003", source: "Bakery XYZ", food_type: "Bread & Pastries", quantity_kg: 15, status: "Delivered", pickup_location: "Downtown Bakery", delivery_location: "Community Shelter", estimated_kg_to_save: 15 },
    { id: "F004", source: "Supermarket Plus", food_type: "Canned Foods", quantity_kg: 62, status: "Pending", pickup_location: "Mall Area", delivery_location: "School Meal Program", estimated_kg_to_save: 62 },
  ],
  stats: {
    total_redistributed_kg: 512,
    meals_saved: 1280,
    waste_reduced_pct: 35,
    active_transfers: 12,
    partner_organizations: 18,
  },
});

export const generateMockWaste = () => [
  { zone: "Zone A - Downtown", current_fill_pct: 78, hours_to_full: 3, needs_collection: true, collection_priority: "high", last_emptied: "2 days ago" },
  { zone: "Zone B - Residential", current_fill_pct: 45, hours_to_full: 12, needs_collection: false, collection_priority: "low", last_emptied: "5 days ago" },
  { zone: "Zone C - Industrial", current_fill_pct: 92, hours_to_full: 1, needs_collection: true, collection_priority: "urgent", last_emptied: "1 day ago" },
  { zone: "Zone D - Commercial", current_fill_pct: 61, hours_to_full: 8, needs_collection: false, collection_priority: "medium", last_emptied: "3 days ago" },
  { zone: "Zone E - Park Area", current_fill_pct: 23, hours_to_full: 20, needs_collection: false, collection_priority: "low", last_emptied: "1 week ago" },
];

export const generateMockEnergy = () => ({
  forecast: [
    { hour: 0, predicted_demand_mwh: 180, forecast_load: "low", renewable_percentage: 45 },
    { hour: 1, predicted_demand_mwh: 150, forecast_load: "low", renewable_percentage: 42 },
    { hour: 2, predicted_demand_mwh: 140, forecast_load: "low", renewable_percentage: 40 },
    { hour: 6, predicted_demand_mwh: 220, forecast_load: "medium", renewable_percentage: 35 },
    { hour: 12, predicted_demand_mwh: 450, forecast_load: "high", renewable_percentage: 62 },
    { hour: 18, predicted_demand_mwh: 380, forecast_load: "high", renewable_percentage: 48 },
  ],
  trend: [
    { hour: "0h", demand_mwh: 180, renewable_mwh: 81, grid_load: "low" },
    { hour: "2h", demand_mwh: 140, renewable_mwh: 56, grid_load: "low" },
    { hour: "4h", demand_mwh: 160, renewable_mwh: 64, grid_load: "low" },
    { hour: "6h", demand_mwh: 220, renewable_mwh: 77, grid_load: "medium" },
    { hour: "9h", demand_mwh: 380, renewable_mwh: 247, grid_load: "medium" },
    { hour: "12h", demand_mwh: 450, renewable_mwh: 279, grid_load: "high" },
    { hour: "15h", demand_mwh: 420, renewable_mwh: 210, grid_load: "high" },
    { hour: "18h", demand_mwh: 380, renewable_mwh: 182, grid_load: "high" },
    { hour: "21h", demand_mwh: 280, renewable_mwh: 84, grid_load: "medium" },
  ],
});

export const generateMockDashboard = () => ({
  timestamp: new Date().toISOString(),
  transport: { routes_optimized: 24, total_distance_saved_km: 1280, fuel_saved_liters: 324, co2_reduced_kg: 750 },
  food: { kg_redistributed_today: 512, meals_saved: 1280 },
  waste: { total_fill_pct: 59, urgent_zones: 2, collections_scheduled: 8 },
  energy: { current_demand_mwh: 450, renewable_mix_pct: 62, grid_status: "Stable" },
  overall_sustainability_score: 78,
  alerts: [
    { type: "warning", message: "Zone C - Waste bin at 92% capacity, urgent collection needed" },
    { type: "info", message: "Solar generation peak at 12:00 - shift demand to peak hours" },
    { type: "success", message: "Today: 35% food waste reduction vs baseline" },
  ],
});
