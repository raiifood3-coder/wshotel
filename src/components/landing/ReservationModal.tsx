import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useSiteContent } from "@/context/SiteContentContext";
import { supabase } from "@/lib/supabase";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LABEL_S: React.CSSProperties = {
  color: "#3D2B1F",
  fontWeight: 600,
  fontSize: "0.82rem",
  marginBottom: "0.3rem",
};
const INPUT_S: React.CSSProperties = {
  background: "#FBF9FA",
  border: "1px solid #d4c9bf",
  color: "#2C2A29",
  height: "3rem",
  borderRadius: "10px",
};

const schema = z.object({
  name: z.string().min(2, "Nome obrigatório"),
  cpf: z.string().min(11, "CPF inválido"),
  phone: z.string().min(10, "Telefone obrigatório"),
  email: z.string().email("E-mail inválido"),
  address: z.string().min(5, "Endereço necessário"),
  checkIn: z.string().min(1, "Data de entrada obrigatória"),
  checkOut: z.string().min(1, "Data de saída obrigatória"),
  category: z.string().min(1, "Selecione a unidade"),
  guests: z.string().min(1, "Informe o número de hóspedes"),
  lgpd: z.boolean().refine((v) => v === true, "Aceite os termos"),
});

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal = ({ isOpen, onClose }: Props) => {
  const { content } = useSiteContent();

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "", cpf: "", phone: "", email: "", address: "",
      checkIn: "", checkOut: "", category: "", guests: "", lgpd: false,
    },
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const onSubmit = async (data: z.infer<typeof schema>) => {
    try {
      await supabase.from("checkins").insert({
        ...data,
        createdAt: new Date().toISOString(),
        status: "novo",
        source: "site_oficial",
      });

      const msg =
        `*FICHA FNRH - WS HOTEL* 🏨\n\n` +
        `👤 *Hóspede:* ${data.name}\n🆔 *CPF:* ${data.cpf}\n📱 *Tel:* ${data.phone}\n🏠 *End:* ${data.address}\n\n` +
        `📅 *Entrada:* ${data.checkIn}\n📅 *Saída:* ${data.checkOut}\n🛏️ *Unidade:* ${data.category}\n👥 *Hóspedes:* ${data.guests}\n💰 *Preço:* A combinar no WhatsApp.`;

      window.open(`https://wa.me/${content.wsWhatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
      form.reset();
      onClose();
    } catch {
      alert("Erro ao salvar. Você pode nos chamar direto no WhatsApp!");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay escuro */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[9998]"
            style={{ background: "rgba(26,18,9,0.72)", backdropFilter: "blur(4px)" }}
          />

          {/* Painel do formulário */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed z-[9999] inset-x-0 bottom-0 md:inset-0 md:flex md:items-center md:justify-center"
          >
            <div
              className="relative w-full md:max-w-2xl md:mx-4 max-h-[92dvh] overflow-y-auto"
              style={{
                background: "#FFFFFF",
                borderRadius: "28px 28px 0 0",
                boxShadow: "0 -8px 60px rgba(0,0,0,0.25)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Puxador visual mobile */}
              <div className="flex justify-center pt-3 pb-1 md:hidden">
                <div className="w-10 h-1 rounded-full" style={{ background: "#D4C9BF" }} />
              </div>

              {/* Header do modal */}
              <div
                className="flex items-center justify-between px-6 pt-5 pb-4 sticky top-0 bg-white z-10"
                style={{ borderBottom: "1px solid rgba(184,146,106,0.2)" }}
              >
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.35em] font-bold mb-0.5"
                    style={{ color: "#B8926A" }}
                  >
                    Formulário Oficial
                  </p>
                  <h2 className="text-xl font-serif" style={{ color: "#3D2B1F" }}>
                    Faça sua Reserva / Cotação
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="flex items-center justify-center w-9 h-9 rounded-full transition-all"
                  style={{ background: "#F2EDE4" }}
                >
                  <X size={18} style={{ color: "#3D2B1F" }} />
                </button>
              </div>

              {/* Formulário */}
              <div className="px-6 py-6">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="grid grid-cols-1 md:grid-cols-2 gap-5"
                  >
                    <div className="md:col-span-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel style={LABEL_S}>Nome Completo</FormLabel>
                            <FormControl>
                              <Input style={INPUT_S} {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="cpf"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>CPF (FNRH)</FormLabel>
                          <FormControl>
                            <Input placeholder="000.000.000-00" style={INPUT_S} {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="(66) 9..." style={INPUT_S} {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>E-mail</FormLabel>
                          <FormControl>
                            <Input style={INPUT_S} {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>Endereço (Cidade/UF)</FormLabel>
                          <FormControl>
                            <Input style={INPUT_S} {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="checkIn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>Check-in</FormLabel>
                          <FormControl>
                            <Input type="date" style={INPUT_S} {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="checkOut"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>Check-out</FormLabel>
                          <FormControl>
                            <Input type="date" style={INPUT_S} {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>Unidade</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger style={INPUT_S}>
                                <SelectValue placeholder="Selecione..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="central">WS Central</SelectItem>
                              <SelectItem value="charme">WS Charme</SelectItem>
                              <SelectItem value="flat">Flat Master ✨ (Exclusivo)</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={LABEL_S}>Hóspedes</FormLabel>
                          <Select onValueChange={field.onChange}>
                            <FormControl>
                              <SelectTrigger style={INPUT_S}>
                                <SelectValue placeholder="Qtd..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Array.from({ length: 10 }, (_, i) => (
                                <SelectItem key={i + 1} value={String(i + 1)}>
                                  {i + 1} {i === 0 ? "Pessoa" : "Pessoas"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />

                    <div className="md:col-span-2 pt-2 space-y-4">
                      <button
                        type="submit"
                        className="w-full py-4 rounded-2xl text-base font-bold tracking-wide text-white transition-all active:scale-[0.98]"
                        style={{ background: "#B8926A" }}
                      >
                        Confirmar Reserva via WhatsApp
                      </button>

                      <FormField
                        control={form.control}
                        name="lgpd"
                        render={({ field }) => (
                          <FormItem className="flex items-center gap-3">
                            <FormControl>
                              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <FormLabel
                              className="text-[11px] leading-snug cursor-pointer"
                              style={{ color: "#6B5A4E" }}
                            >
                              Autorizo o uso dos meus dados para fins de reserva (LGPD).
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    </div>
                  </form>
                </Form>
              </div>

              {/* Espaço seguro no iOS / barra mobile */}
              <div className="h-6 md:hidden" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
