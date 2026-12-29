export type ContactRequest = {
  /** Значение из списка SERVICE_OPTIONS */
  service?: string;
  /** Предзаполненный текст сообщения */
  message?: string;
  /** Метка, по которой форма отслеживает новый запрос */
  nonce: number;
};

export type ContactRequestInput = Omit<ContactRequest, "nonce">;
