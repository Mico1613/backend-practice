import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { ShippingModule } from "./shipping/shipping.module.js";
import { ConfigModule } from "@nestjs/config";
import z from "zod";

@Module({
  imports: [
    ShippingModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: z.object({
        X_API_KEY: z.string().trim().min(1),
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
