import {
  BadgeCheck,
  CarFront,
  Clock3,
  Gauge,
  Handshake,
  MapPinned,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'

export const business = {
  name: 'C&C Talleres el Manaba',
  shortName: 'C&C el Manaba',
  phoneDisplay: '695 133 828',
  phoneHref: 'tel:+34695133828',
  whatsappHref: 'https://wa.me/34695133828',
  mapsHref: 'https://maps.app.goo.gl/38XDnZ1PJrfNTRjY7',
  address: 'Paseo de Talleres 3, Calle B, Nave 48, Villaverde, 28021',
  experience: '20+ anos',
}

export const navLinks = [
  { label: 'Servicios', href: '#services' },
  { label: 'Galeria', href: '#gallery' },
  { label: 'Experiencia', href: '#about' },
  { label: 'Resenas', href: '#reviews' },
  { label: 'Contacto', href: '#contact' },
]

export const trustItems = [
  { value: '20+', label: 'anos de experiencia real' },
  { value: '695 133 828', label: 'atencion directa por telefono y WhatsApp' },
  { value: 'Villaverde', label: 'ubicacion clara en zona de talleres' },
  { value: 'Precio justo', label: 'soluciones asequibles y bien explicadas' },
]

export const reasons = [
  {
    icon: ShieldCheck,
    title: 'Confianza desde el primer contacto',
    description:
      'Un taller que transmite seriedad, escucha el problema real del coche y explica cada paso con claridad.',
  },
  {
    icon: Handshake,
    title: 'Buena atencion que se nota',
    description:
      'La diferencia esta en como se atiende. Trato cercano, respuestas directas y una experiencia mucho mas cuidada de lo habitual.',
  },
  {
    icon: BadgeCheck,
    title: 'Precios asequibles con criterio',
    description:
      'Buscamos soluciones razonables para el cliente sin inflar trabajos ni empujar gastos que el coche no necesita.',
  },
]

export const services = [
  {
    icon: Wrench,
    title: 'Mantenimiento y mecanica general',
    description:
      'Aceite, filtros, frenos, suspension, revisiones y reparaciones habituales para que tu coche funcione fino, seguro y sin sorpresas.',
    bullets: ['Revision por puntos', 'Piezas de confianza', 'Entrega con explicacion final'],
  },
  {
    icon: Gauge,
    title: 'Diagnosis y averias',
    description:
      'Analisis de sintomas, localizacion de fallos y decision tecnica con criterio para evitar cambiar piezas a ciegas.',
    bullets: ['Lectura de fallos', 'Revision tecnica real', 'Plan de accion claro'],
  },
  {
    icon: CarFront,
    title: 'Puesta a punto del vehiculo',
    description:
      'Servicios orientados a recuperar sensaciones, fiabilidad y tranquilidad antes de usar el coche a diario, viajar o pasar ITV.',
    bullets: ['Chequeo preventivo', 'Ajustes de confianza', 'Enfoque practico y realista'],
  },
]

export const galleryItems = [
  {
    title: 'Recepcion del taller',
    category: 'Primer impacto',
    description:
      'Placeholder preparado para una imagen real de fachada o recepcion con una presencia mucho mas cuidada y profesional.',
    placeholder: 'Espacio para foto real de entrada o recepcion',
  },
  {
    title: 'Zona de trabajo',
    category: 'Orden y mecanica',
    description:
      'Bloque visual pensado para mostrar limpieza, organizacion y oficio sin caer en el tipico look generico de taller.',
    placeholder: 'Espacio para foto real de boxes o area mecanica',
  },
  {
    title: 'Revision y diagnosis',
    category: 'Precision tecnica',
    description:
      'Una escena preparada para transmitir control, criterio tecnico y confianza cuando haya imagenes reales del servicio.',
    placeholder: 'Espacio para foto real de diagnosis o motor',
  },
  {
    title: 'Entrega del vehiculo',
    category: 'Experiencia final',
    description:
      'La composicion queda lista para reforzar la sensacion de trato cercano, buena entrega y satisfaccion del cliente.',
    placeholder: 'Espacio para foto real de entrega o coche terminado',
  },
]

export const reviews = [
  {
    name: 'Laura M.',
    role: 'Revision y mantenimiento',
    quote:
      'Da confianza desde que llegas. Me explicaron lo necesario con claridad, el trato fue muy bueno y el precio me parecio razonable.',
  },
  {
    name: 'David R.',
    role: 'Averia y diagnosis',
    quote:
      'Lo que mas valoro es que hablan claro. Se nota la experiencia y no intentan cobrar trabajos que el coche no necesita.',
  },
  {
    name: 'Carlos S.',
    role: 'Puesta a punto',
    quote:
      'Un taller serio y cercano. Muy buena atencion y la sensacion de dejar el coche en manos que realmente saben lo que hacen.',
  },
]

export const stats = [
  { value: '20+', label: 'anos resolviendo averias y mantenimientos' },
  { value: 'Lun a sab', label: 'horario amplio para facilitar la visita' },
  { value: 'Trato cercano', label: 'diferencial real del taller' },
]

export const contactDetails = [
  { icon: Phone, label: 'Telefono', value: '695 133 828', href: 'tel:+34695133828' },
  {
    icon: MapPinned,
    label: 'Direccion',
    value: business.address,
    href: business.mapsHref,
  },
  {
    icon: Clock3,
    label: 'Horario',
    value: 'Lun a vie: 9:00 a 14:00 y 16:00 a 20:00 | Sab: 9:00 a 14:00',
  },
  {
    icon: Sparkles,
    label: 'Diferencial',
    value: 'Precios asequibles y buena atencion',
  },
]
