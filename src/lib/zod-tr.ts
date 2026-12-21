import { z } from "zod";

// Doğrulama hataları kullanıcıya Türkçe gösterilir (varsayılan İngilizce iletiler yerine).
z.config(z.locales.tr());
