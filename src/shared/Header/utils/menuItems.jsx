export const menuItems = [
    {
      key: 'home',
      label: 'Главная',
    },
    {
      key: 'models',
      label: '3D Модели',
      children: [
        { key: 'characters', label: 'Персонажи' },
        { key: 'environments', label: 'Окружение' },
        { key: 'props', label: 'Объекты' },
        { key: 'vehicles', label: 'Транспорт' },
      ],
    },
    {
      key: 'materials',
      label: 'Материалы',
    },
    {
      key: 'animations',
      label: 'Анимации',
    },
    {
      key: 'plugins',
      label: 'Плагины',
    },
  ];