import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import colors from "../theme/colors";
import spacing from "../theme/spacing";
import BottomTabBar from "../components/BottomTabBar";

import { getProductMedia } from "../services/mediaService";
import { createReservation } from "../services/reservationService";
import { useSession } from "../context/SessionContext";
import { getLocalImage } from "../utils/imageResolver";
import { getAgeRangeLabel } from "../utils/ageRange";

export default function ProductDetailsScreen({ route, navigation }) {
  const product = route?.params?.product;

  const { client } = useSession();

  const [media, setMedia] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [reserving, setReserving] = useState(false);
  const [reserved, setReserved] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!product?.produtoId) return;

    async function loadMedia() {
      try {
        const data = await getProductMedia(product.produtoId);

        const images = data.filter(
          (item) => String(item.tipo).toLowerCase() === "imagem"
        );

        setMedia(images);
        setSelectedImage(0);
      } catch (error) {
        console.error("Erro ao carregar mídias:", error);
      }
    }

    loadMedia();
  }, [product?.produtoId]);

  if (!product) {
    return (
      <ScreenContainer footer={<BottomTabBar />}>
        <Text>Produto não encontrado.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text>Voltar</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  const images = [
    { id: "principal", url: product.imagem },
    ...media,
  ];

  const formatPrice = (price) =>
    `R$ ${Number(price).toFixed(2).replace(".", ",")}`;

  async function handleReservation() {
    if (!client) {
      setFeedback({
        type: "error",
        text: "Você precisa entrar na sua conta para reservar.",
      });
      return;
    }

    if (product.status !== 1) {
      setFeedback({
        type: "error",
        text: "Esta peça não está disponível para reserva.",
      });
      return;
    }

    try {
      setReserving(true);
      setFeedback(null);

      await createReservation(
        product.produtoId,
        client.clienteId
      );

      setReserved(true);

      setFeedback({
        type: "success",
        text: "Reserva realizada com sucesso!",
      });
    } catch (error) {
      console.error("Erro ao reservar produto:", error);

      setFeedback({
        type: "error",
        text: "Não foi possível reservar. O produto pode não estar mais disponível. Tente novamente.",
      });
    } finally {
      setReserving(false);
    }
  }

  return (
    <ScreenContainer
      contentStyle={styles.container}
      footer={<BottomTabBar />}
    >
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <View
        style={styles.imageContainer}
        onLayout={(event) =>
          setCarouselWidth(event.nativeEvent.layout.width)
        }
      >
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(event) => {
            if (carouselWidth > 0) {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / carouselWidth
              );
              setSelectedImage(index);
            }
          }}
        >
          {images.map((item, index) => {
            const imageSource = getLocalImage(item.url);

            return (
              <View
                key={item.midiaId ?? item.id}
                style={[
                  styles.imagePage,
                  { width: carouselWidth },
                ]}
              >
                {imageSource ? (
                  <Image
                    source={imageSource}
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>
                      Foto do produto {index + 1}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </ScrollView>
      </View>

      {images.length > 1 && (
        <View style={styles.indicators}>
          {images.map((item, index) => (
            <View
              key={item.midiaId ?? item.id}
              style={[
                styles.indicator,
                selectedImage === index && styles.activeIndicator,
              ]}
            />
          ))}
        </View>
      )}

      <View style={styles.information}>
        <Text style={styles.condition}>
          {product.genero}
        </Text>

        <Text style={styles.name}>
          {product.descricao}
        </Text>

        <Text style={styles.price}>
          {formatPrice(product.preco)}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Informações do produto
        </Text>

        <Text style={styles.detail}>
          Faixa etária: {getAgeRangeLabel(product.faixaEtaria)}
        </Text>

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

        <TouchableOpacity
          style={[
            styles.buyButton,
            (reserving || reserved || product.status !== 1) &&
              styles.disabledButton,
          ]}
          onPress={handleReservation}
          disabled={reserving || reserved || product.status !== 1}
        >
          <Text style={styles.buyButtonText}>
            {reserving
              ? "Reservando..."
              : reserved
                ? "Reserva realizada"
                : product.status !== 1
                  ? "Produto indisponível"
                  : "Tenho interesse"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },

  backButton: {
    marginBottom: spacing.md,
  },

  backText: {
    color: colors.primary,
    fontSize: 16,
  },

  imageContainer: {
    height: 330,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: colors.inputBorder,
  },

  imagePage: {
    height: "100%",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  placeholderText: {
    color: colors.textSecondary,
  },

  indicators: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.sm,
    gap: 7,
  },

  indicator: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.inputBorder,
  },

  activeIndicator: {
    width: 18,
    backgroundColor: colors.primary,
  },

  information: {
    paddingTop: spacing.lg,
  },

  condition: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "700",
  },

  name: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "700",
    marginTop: spacing.sm,
  },

  price: {
    color: colors.primary,
    fontSize: 23,
    fontWeight: "700",
    marginTop: spacing.sm,
  },

  divider: {
    height: 1,
    backgroundColor: colors.inputBorder,
    marginVertical: spacing.lg,
  },

  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },

  detail: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.sm,
  },

  feedback: {
    padding: spacing.md,
    borderRadius: 8,
    marginTop: spacing.md,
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

  buyButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buyButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
