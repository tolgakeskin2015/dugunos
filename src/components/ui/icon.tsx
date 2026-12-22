import {
  Armchair, ArrowRight, BarChart3, Bell, Bot, Box, Boxes, BrainCircuit, Briefcase, Building2, Calendar, CalendarCheck, CalendarHeart, Camera, Car,
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Circle, ClipboardList, Clock, CreditCard, Crown, DatabaseBackup, Eye, FileSearch,
  FileText, Files, Flower2, Gavel, Gem, Gift, GraduationCap, Handshake, HandCoins, Heart, HeartHandshake, House, Image, Inbox, Info, KeyRound,
  Landmark, Layers, LayoutDashboard, LayoutGrid, Lightbulb, ListChecks, Lock, LogOut, Mail, Map, MapPin, Megaphone, Menu, MessageSquare, MonitorSmartphone,
  Music, Network, Package, Palmtree, PenLine, Pencil, Plane, Plus, Receipt, Refrigerator, Repeat, ScrollText, Search, Settings, Shield, ShieldCheck,
  Shirt, ShoppingBag, Sofa, Sparkles, Star, StickyNote, Store, Tags, Target, Trash2, TriangleAlert, Truck, Upload, UserPlus, UserRound, Users,
  UsersRound, Wallet, WandSparkles, X, Send, Scale, Activity, Route, Brush, Ban, Braces, Globe, PlusCircle, Hourglass, CalendarX, CalendarClock, CalendarPlus, FileUp, Tag, Phone, Copy, RefreshCw, MailOpen, ExternalLink, Zap, Palette, Coins, Timer, Share2, Smartphone, CalendarRange, Download, Filter, PencilLine, Table, TrendingUp, Cake, CircleCheck, CircleX, UtensilsCrossed, BedDouble, ImagePlus, ArrowUp, ArrowDown, BadgeCheck, CalendarDays, Video, Paperclip, Archive, Forward, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Armchair, ArrowRight, BarChart3, Bell, Bot, Box, Boxes, BrainCircuit, Briefcase, Building2, Calendar, CalendarCheck, CalendarHeart, Camera, Car,
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Circle, ClipboardList, Clock, CreditCard, Crown, DatabaseBackup, Eye, FileSearch,
  FileText, Files, Flower2, Gavel, Gem, Gift, GraduationCap, Handshake, HandCoins, Heart, HeartHandshake, House, Image, Inbox, Info, KeyRound,
  Landmark, Layers, LayoutDashboard, LayoutGrid, Lightbulb, ListChecks, Lock, LogOut, Mail, Map, MapPin, Megaphone, Menu, MessageSquare, MonitorSmartphone,
  Music, Network, Package, Palmtree, PenLine, Pencil, Plane, Plus, Receipt, Refrigerator, Repeat, ScrollText, Search, Settings, Shield, ShieldCheck,
  Shirt, ShoppingBag, Sofa, Sparkles, Star, StickyNote, Store, Tags, Target, Trash2, TriangleAlert, Truck, Upload, UserPlus, UserRound, Users,
  UsersRound, Wallet, WandSparkles, X, Send, Scale, Activity, Route, Brush, Ban, Braces, Globe, PlusCircle, Hourglass, CalendarX, CalendarClock, CalendarPlus, FileUp, Tag, Phone, Copy, RefreshCw, MailOpen, ExternalLink, Zap, Palette, Coins, Timer, Share2, Smartphone, CalendarRange, Download, Filter, PencilLine, Table, TrendingUp, Cake, CircleCheck, CircleX, UtensilsCrossed, BedDouble, ImagePlus, ArrowUp, ArrowDown, BadgeCheck, CalendarDays, Video, Paperclip, Archive, Forward,
};

export function Icon({ name, className, strokeWidth = 1.75 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = ICONS[name] ?? Circle;
  return <C className={className ?? "size-5"} strokeWidth={strokeWidth} aria-hidden />;
}
