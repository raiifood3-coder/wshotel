import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSiteContent } from "@/context/SiteContentContext";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LABEL_S = { color: "#2C2A29", fontWeight: 600, fontSize: "0.85rem", marginBottom: "0.4rem" };
const INPUT_S = { background: "#FBF9FA", border: "1px solid #d4c9bf", color: "#2C2A29", height: "3.2rem" };

const reservationSchema = z.object({
  name: z.string().min(2, "Nome obrigatório"),
  cpf: z.string().min(11, "CPF inválido"),
  phone: z.string().min(10, "Telefone obrigatório"),
  email: z.string().email("E-mail inválido"),
  address: z.string().min(5, "Endereço necessário"),
  checkIn: z.string().min(1, "Data de entrada obrigatória"),
  checkOut: z.string().min(1, "Data de saída obrigatória"),
  category: z.string().min(1, "Selecione a unidade"),
  guests: z.string().min(1, "Informe o número de hóspedes"),
  lgpd: z.boolean().refine(val => val === true, "Aceite os termos")
});

export const ReservationSection = () => {
  const { content } = useSiteContent();
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof reservationSchema>>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "", cpf: "", phone: "", email: "", address: "",
      checkIn: "", checkOut: "", category: "", guests: "", lgpd: false
    },
  });

  const onSubmit = async (data: z.infer<typeof reservationSchema>) => {
    try {
      // 1. 🔥 SALVA NO PAINEL (FIREBASE)
      await supabase.from("checkins").insert({
        ...data,
        createdAt: new Date().toISOString(),
        status: "novo",
        source: "site_oficial"
      });

      // 2. 📱 MENSAGEM WHATSAPP
      const msg = `*FICHA FNRH - WS HOTEL* 🏨\n\n` +
        `👤 *Hóspede:* ${data.name}\n🆔 *CPF:* ${data.cpf}\n📱 *Tel:* ${data.phone}\n🏠 *End:* ${data.address}\n\n` +
        `📅 *Entrada:* ${data.checkIn}\n📅 *Saída:* ${data.checkOut}\n🛏️ *Unidade:* ${data.category}\n👥 *Hóspedes:* ${data.guests}\n💰 *Preço:* A combinar no WhatsApp.`;

      window.open(`https://wa.me/${content.wsWhatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
      form.reset();
      alert("Reserva salva e enviada!");
    } catch (e) {
      alert("Erro ao salvar, mas pode chamar no WhatsApp!");
    }
  };

  return (
    <section id="reservas" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="https://i.postimg.cc/Hsnf88BP/IMG-20260413-WA0022.jpg" className="w-full h-full object-cover" alt="Fundo" />
        <div className="absolute inset-0 bg-stone-950/85 backdrop-blur-[2px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif italic text-white mb-6">Faça sua Reserva</h2>
          <p className="text-stone-300 text-lg">Preencha sua ficha oficial para garantir sua cotação exclusiva.</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white p-6 md:p-12 rounded-[2.5rem] shadow-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2"><FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>Nome Completo</FormLabel><FormControl><Input style={INPUT_S} {...field} /></FormControl></FormItem>
              )} /></div>
              <FormField control={form.control} name="cpf" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>CPF (FNRH)</FormLabel><FormControl><Input placeholder="000.000.000-00" style={INPUT_S} {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>WhatsApp</FormLabel><FormControl><Input placeholder="(66) 9..." style={INPUT_S} {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>E-mail</FormLabel><FormControl><Input style={INPUT_S} {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>Endereço (Cidade/UF)</FormLabel><FormControl><Input style={INPUT_S} {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="checkIn" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>Check-in</FormLabel><FormControl><Input type="date" style={INPUT_S} {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="checkOut" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>Check-out</FormLabel><FormControl><Input type="date" style={INPUT_S} {...field} /></FormControl></FormItem>
              )} />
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
              <FormField control={form.control} name="guests" render={({ field }) => (
                <FormItem><FormLabel style={LABEL_S}>Hóspedes</FormLabel><Select onValueChange={field.onChange}><FormControl><SelectTrigger style={INPUT_S}><SelectValue placeholder="Qtd..." /></SelectTrigger></FormControl><SelectContent><SelectItem value="1">1 Pessoa</SelectItem>
<SelectItem value="2">2 Pessoas</SelectItem>
<SelectItem value="3">3 Pessoas</SelectItem>
<SelectItem value="4">4 Pessoas</SelectItem>
<SelectItem value="5">5 Pessoas</SelectItem>
<SelectItem value="6">6 Pessoas</SelectItem>
<SelectItem value="7">7 Pessoas</SelectItem>
<SelectItem value="8">8 Pessoas</SelectItem>
<SelectItem value="9">9 Pessoas</SelectItem>
<SelectItem value="10">10 Pessoas</SelectItem></SelectContent></Select></FormItem>
              )} />
              <div className="md:col-span-2 pt-4">
                <Button type="submit" className="w-full bg-[#2C2A29] text-white h-16 rounded-2xl text-xl shadow-lg">Confirmar Reserva via WhatsApp</Button>
                <FormField control={form.control} name="lgpd" render={({ field }) => (
                  <FormItem className="flex items-center space-x-3 mt-4"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel className="text-[11px] text-stone-500">Autorizo o uso dos meus dados para fins de reserva.</FormLabel></FormItem>
                )} />
              </div>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
};