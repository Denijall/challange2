import { Pressable, StyleSheet, Text, View } from 'react-native';

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function PostCard({
  post,
  onPress,
}: {
  post: Post;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.title}>{post.title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  title: {
    fontWeight: "bold",
  },
});