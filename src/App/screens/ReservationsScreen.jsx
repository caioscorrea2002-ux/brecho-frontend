
import React, { useCallback, useState } from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

import BottomTabBar from "../components/BottomTabBar";

import { useSession } from "../context/SessionContext";
import {
  getReservationsByClient,
  cancelReservation,
} from "../services/reservationService";
import { getProducts } from "../services/productService";
import { getLocalImage } from "../utils/imageResolver";
import { ROUTES } from "../routes/routes";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

function formatPrice(price) {
  return `R$ ${Number(price).toFixed(2).replace(".", ",")}`;
}

function formatDate(date) {
  if (!date) return "Data não informada";

  const [year, month, day] = date.split("-");

  return `${day}/${month}/${year}`;
}

export default function ReservationsScreen({ navigation }) {
  const { client } = useSession();

  const [reservations, setReservations] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [cancelingId, setCancelingId] = useState(null);
  const [confirmationId, setConfirmationId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadReservations() {
        setLoading(true);
        setError(false);

        try {
          if (!client?.clienteId) {
            setReservations([]);
            return;
          }

          const data = await getReservationsByClient(
            client.clienteId
          );

          if (!isActive) return;

          setReservations(data);

          try {
            const productData = await getProducts();

            if (isActive) {
              setProducts(productData);
            }
          } catch (productError) {
            console.error(
              "Erro ao carregar produtos:",
              productError
            );
          }
        } catch (error) {
          console.error("Erro ao carregar reservas:", error);

          if (isActive) {
            setError(true);
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      }

      loadReservations();

      return () => {
        isActive = false;
      };
    }, [client?.clienteId])
  );

  function handleCancelReservation(reservation) {
    setFeedback(null);

    setConfirmationId((current) =>
      current === reservation.reservaId
        ? null
        : reservation.reservaId
    );
  }

  async function executeCancellation(reservation) {
    try {
      setCancelingId(reservation.reservaId);
      setFeedback(null);

      await cancelReservation(reservation.reservaId);

      setReservations((current) =>
        current.filter(
          (item) =>
            item.reservaId !== reservation.reservaId
        )
      );

      setConfirmationId(null);

      setFeedback({
        type: "success",
        text: "Reserva cancelada. O produto voltou a ficar disponível.",
      });
    } catch (error) {
      console.error("Erro ao cancelar reserva:", error);

      setFeedback({
        type: "error",
        text: "Não foi possível cancelar a reserva. Tente novamente.",
      });
    } finally {
      setCancelingId(null);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Minhas reservas</Text>

          <Text style={styles.subtitle}>
            Confira as peças que você reservou.
          </Text>

          {/* Mensagem de retorno */}
          {feedback && (
            <View
              style={[
                styles.feedback,
                feedback.type === "success"
                  ? styles.successFeedback
                  : styles.errorFeedback,
              ]}
            >
              <Text
                style={[
                  styles.feedbackText,
                  feedback.type === "success"
                    ? styles.successText
                    : styles.errorText,
                ]}
              >
                {feedback.text}
              </Text>
            </View>
          )}

          {loading ? (
            <ActivityIndicator
              size="large"
              color={colors.primary}
              style={styles.loader}
            />
          ) : error ? (
            <Text style={styles.message}>
              Não foi possível carregar suas reservas.
            </Text>
          ) : reservations.length === 0 ? (
            <Text style={styles.message}>
              Você ainda não possui reservas.
            </Text>
          ) : (
            <View style={styles.list}>
              {reservations.map((reservation) => {
                const product = products.find(
                  (item) =>
                    Number(item.produtoId) ===
                    Number(reservation.produtoId)
                );

                const imageSource = product?.imagem
                  ? getLocalImage(product.imagem)
                  : null;

                const isConfirming =
                  confirmationId === reservation.reservaId;

                const isCanceling =
                  cancelingId === reservation.reservaId;

                return (
                  <View
                    key={reservation.reservaId}
                    style={styles.reservationCard}
                  >
                    <TouchableOpacity
                      style={styles.productRow}
                      activeOpacity={product ? 0.85 : 1}
                      onPress={() => {
                        if (product) {
                          navigation.navigate(
                            ROUTES.PRODUCT_DETAILS,
                            { product }
                          );
                        }
                      }}
                    >
                      {imageSource ? (
                        <Image
                          source={imageSource}
                          style={styles.productImage}
                          resizeMode="cover"
                        />
                      ) : (
                        <View style={styles.imagePlaceholder}>
                          <Text style={styles.placeholderText}>
                            Sem imagem
                          </Text>
                        </View>
                      )}

                      <View style={styles.productInfo}>
                        <Text style={styles.productName}>
                          {product?.descricao ||
                            `Produto #${reservation.produtoId}`}
                        </Text>

                        <Text style={styles.reservationId}>
                          Reserva #{reservation.reservaId}
                        </Text>

                        <Text style={styles.date}>
                          Data: {formatDate(reservation.data)}
                        </Text>

                        <Text style={styles.price}>
                          {formatPrice(reservation.preco)}
                        </Text>
                      </View>
                    </TouchableOpacity>

                    {isConfirming ? (
                      <View style={styles.confirmationBox}>
                        <Text style={styles.confirmationText}>
                          Tem certeza de que deseja cancelar esta reserva?
                        </Text>

                        <View style={styles.confirmationActions}>
                          <TouchableOpacity
                            style={styles.confirmButton}
                            disabled={cancelingId !== null}
                            onPress={() =>
                              executeCancellation(reservation)
                            }
                          >
                            <Text style={styles.confirmButtonText}>
                              {isCanceling
                                ? "Cancelando..."
                                : "Confirmar cancelamento"}
                            </Text>
                          </TouchableOpacity>

                          <TouchableOpacity
                            style={styles.keepButton}
                            disabled={cancelingId !== null}
                            onPress={() => setConfirmationId(null)}
                          >
                            <Text style={styles.keepButtonText}>
                              Manter reserva
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={[
                          styles.cancelButton,
                          cancelingId !== null &&
                            styles.cancelButtonDisabled,
                        ]}
                        disabled={cancelingId !== null}
                        onPress={() =>
                          handleCancelReservation(reservation)
                        }
                      >
                        <Text style={styles.cancelButtonText}>
                          Cancelar reserva
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>

        <BottomTabBar activeTab="Perfil" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primary,
  },

  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },

  backButton: {
    marginBottom: spacing.md,
  },

  backText: {
    color: colors.primary,
    fontSize: 16,
  },

  title: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: "700",
    marginBottom: spacing.xs,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.lg,
  },

  feedback: {
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
  },

  successFeedback: {
    backgroundColor: "#EAF5EC",
  },

  errorFeedback: {
    backgroundColor: "#FDECEC",
  },

  feedbackText: {
    fontSize: 13,
    fontWeight: "600",
  },

  successText: {
    color: "#287D3C",
  },

  errorText: {
    color: colors.error,
  },

  loader: {
    marginVertical: spacing.xl,
  },

  message: {
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: spacing.xl,
  },

  list: {
    gap: spacing.md,
  },

  reservationCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.sm,
    overflow: "hidden",
  },

  productRow: {
    flexDirection: "row",
  },

  productImage: {
    width: 105,
    height: 135,
    borderRadius: 8,
  },

  imagePlaceholder: {
    width: 105,
    height: 135,
    borderRadius: 8,
    backgroundColor: colors.inputBorder,
    alignItems: "center",
    justifyContent: "center",
  },

  placeholderText: {
    color: colors.textSecondary,
    fontSize: 11,
  },

  productInfo: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: "center",
  },

  productName: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: spacing.xs,
  },

  reservationId: {
    color: colors.textSecondary,
    fontSize: 11,
    marginBottom: spacing.xs,
  },

  date: {
    color: colors.textSecondary,
    fontSize: 12,
  },

  price: {
    color: colors.primary,
    fontSize: 17,
    fontWeight: "700",
    marginTop: spacing.sm,
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: spacing.md,
  },

  cancelButtonDisabled: {
    opacity: 0.5,
  },

  cancelButtonText: {
    color: colors.error,
    fontSize: 13,
    fontWeight: "700",
  },

  confirmationBox: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: spacing.md,
    marginTop: spacing.md,
  },

  confirmationText: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: spacing.md,
  },

  confirmationActions: {
    gap: spacing.sm,
  },

  confirmButton: {
    backgroundColor: colors.error,
    borderRadius: 8,
    padding: spacing.md,
    alignItems: "center",
  },

  confirmButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "700",
  },

  keepButton: {
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 8,
    padding: spacing.md,
    alignItems: "center",
  },

  keepButtonText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: "600",
  },
});
