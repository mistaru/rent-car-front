import type { RouteRecordRaw } from 'vue-router';

const staticRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/home/Home.vue'),
    meta: { public: true },
  },
  {
    path: '/ironhourse/v1',
    alias: '/ironhorse/v1',
    name: 'IronHorseV1',
    component: () => import('@/pages/home/Home.vue'),
    meta: { public: true },
  },
  {
    path: '/ironhourse/v2',
    alias: '/ironhorse/v2',
    name: 'IronHorseV2',
    component: () => import('@/pages/home/HomeV2.vue'),
    meta: { public: true },
  },
  {
    path: '/ironhourse/v3',
    alias: '/ironhorse/v3',
    name: 'IronHorseV3',
    component: () => import('@/pages/home/HomeV3.vue'),
    meta: { public: true },
  },
  {
    path: '/ironhourse/v4',
    alias: '/ironhorse/v4',
    name: 'IronHorseV4',
    component: () => import('@/pages/home/HomeV4.vue'),
    meta: { public: true },
  },
  {
    path: '/ironhourse/v55',
    alias: '/ironhorse/v55',
    name: 'IronHorseV55',
    component: () => import('@/pages/home/HomeV55.vue'),
    meta: { public: true },
  },
  {
    path: '/home',
    redirect: '/bookings',
  },
  {
    path: '/vehicles',
    name: 'Vehicles',
    component: () => import('@/pages/rental/Vehicles.vue'),
    meta: { public: true },
  },
  {
    path: '/checkout/:id?',
    name: 'Checkout',
    component: () => import('@/pages/rental/Checkout.vue'),
    meta: { public: true },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/Login.vue'),
    meta: { public: true },
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/pages/Profile.vue'),
  },
  {
    path: '/bookings',
    name: 'BookingsAdmin',
    component: () => import('@/pages/BookingsAdmin.vue'),
  },
  {
    path: '/vehicles-admin',
    name: 'VehiclesAdmin',
    component: () => import('@/pages/VehiclesAdmin.vue'),
  },
  {
    path: '/payments-admin',
    name: 'PaymentsAdmin',
    component: () => import('@/pages/PaymentAdmin.vue'),
  },
  {
    path: '/auth',
    name: 'Users',
    component: () => import('@/pages/Credentials/Users.vue'),
  },
  {
    path: '/roles',
    name: 'Roles',
    component: () => import('@/pages/Credentials/Roles.vue'),
  },
  {
    path: '/permission',
    name: 'Permission',
    component: () => import('@/pages/Credentials/Permissions.vue'),
  },
  {
    path: '/services-admin',
    name: 'ServicesAdmin',
    component: () => import('@/pages/ServicesAdmin.vue'),
  },
  {
    path: '/reports',
    name: 'Reports',
    component: () => import('@/pages/Reports.vue'),
  },
  {
    path: '/vehicle-attrs',
    name: 'VehicleAttrsAdmin',
    component: () => import('@/pages/VehicleAttrsAdmin.vue'),
  },
  {
    path: '/bookings-calendar',
    name: 'BookingsCalendar',
    component: () => import('@/pages/BookingsCalendar.vue'),
  },
  {
    path: '/bookings-table-calendar',
    name: 'BookingsTableCalendar',
    component: () => import('@/pages/BookingsTableCalendar.vue'),
  },
  {
    path: '/audit-log',
    name: 'AuditLog',
    component: () => import('@/pages/AuditLogAdmin.vue'),
  },
  {
    path: '/pricing-templates',
    name: 'PricingTemplatesAdmin',
    component: () => import('@/pages/PricingTemplatesAdmin.vue'),
  },
  {
    path: '/:catchAll(.*)',
    name: 'NotFound',
    component: () => import('@/pages/NotFound.vue'),
  },
];

export default staticRoutes;
