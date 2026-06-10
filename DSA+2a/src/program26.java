import java.util.LinkedList;

public class program26 {

    static void deleteValue(LinkedList<Integer> list, int value) {

        int index = 0;

        while (index < list.size()) {
            if (list.get(index) == value) {
                list.remove(index);
                return;
            }
            index++;
        }
    }

    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();
        list.add(1);
        list.add(2);
        list.add(3);
        list.add(4);

        // delete 3 (same as deleting given node)
        deleteValue(list, 3);

        System.out.println(list);
    }
}
